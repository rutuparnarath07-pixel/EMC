import io
import unittest
from email.message import Message
from urllib.error import HTTPError, URLError
from unittest.mock import patch

from flask import Flask

from backend.routes.api import api_bp


class FakeResponse:
    headers = {'Content-Type': 'application/json'}

    def __init__(self, body, status=200):
        self.body = body
        self.status = status

    def __enter__(self):
        return self

    def __exit__(self, *args):
        return False

    def read(self):
        return self.body


class CareerApiProxyTests(unittest.TestCase):
    def setUp(self):
        app = Flask(__name__)
        app.config['TALENT_API_BASE_URL'] = 'https://talent.example.test'
        app.register_blueprint(api_bp)
        self.client = app.test_client()

    def test_openings_are_forwarded_to_portal_with_query_string(self):
        body = b'{"success":true,"data":{"items":[]}}'
        with patch('backend.routes.api.urlopen', return_value=FakeResponse(body)) as upstream:
            response = self.client.get('/api/jobs?page=1&pageSize=100')

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data, body)
        request = upstream.call_args.args[0]
        self.assertEqual(
            request.full_url,
            'https://talent.example.test/api/v1/career/openings?page=1&pageSize=100',
        )

    def test_application_forwards_multipart_cv_upload(self):
        with patch(
            'backend.routes.api.urlopen',
            return_value=FakeResponse(b'{"success":true}', 201),
        ) as upstream:
            response = self.client.post(
                '/api/jobs/apply',
                data={
                    'job_id': 'job-cuid',
                    'full_name': 'Test Person',
                    'email': 'test@example.com',
                    'phone': '9876543210',
                    'experience': '3.5',
                    'cv': (io.BytesIO(b'cv-bytes'), 'resume.pdf'),
                },
                content_type='multipart/form-data',
            )

        self.assertEqual(response.status_code, 201)
        request = upstream.call_args.args[0]
        self.assertEqual(
            request.full_url,
            'https://talent.example.test/api/v1/career/applications',
        )
        self.assertTrue(request.get_header('Content-type').startswith('multipart/form-data; boundary='))
        self.assertIn(b'cv-bytes', request.data)

    def test_upstream_http_errors_are_returned_to_the_caller(self):
        headers = Message()
        headers['Content-Type'] = 'application/json'
        error = HTTPError(
            'https://talent.example.test/api/v1/career/applications',
            400,
            'Bad Request',
            headers,
            io.BytesIO(b'{"message":"invalid"}'),
        )
        with patch('backend.routes.api.urlopen', side_effect=error):
            response = self.client.post(
                '/api/jobs/apply',
                data=b'form',
                content_type='multipart/form-data; boundary=test',
            )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(response.get_json(), {'message': 'invalid'})

    def test_missing_configuration_and_unavailable_upstream_are_explicit(self):
        self.client.application.config['TALENT_API_BASE_URL'] = ''
        response = self.client.get('/api/jobs')
        self.assertEqual(response.status_code, 503)

        self.client.application.config['TALENT_API_BASE_URL'] = 'https://talent.example.test'
        with patch('backend.routes.api.urlopen', side_effect=URLError('offline')):
            response = self.client.get('/api/jobs')

        self.assertEqual(response.status_code, 502)
        self.assertEqual(response.get_json(), {'error': 'Career service is temporarily unavailable.'})


if __name__ == '__main__':
    unittest.main()
