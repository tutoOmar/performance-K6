
import http from 'k6/http';
import { check, sleep } from 'k6';
export const options = {
  stages: [
    { duration: '10s', target: 10 }, 
    { duration: '10s', target: 120 },
    { duration: '1m', target: 120 },  
    { duration: '10s', target: 10 },  
  ],
  thresholds: {
    'http_req_duration': ['p(95)<1500'],
    'http_req_failed': ['rate<0.05'],
  },
};
export default function () {
  const res = http.get('https://httpbin.org/get');

  check(res, {
    'status es 200': (r) => r.status === 200,
    'body contiene url': (r) => {
      try {
        const j = r.json();
        return j && j.url && j.url.includes('httpbin.org');
      } catch (e) {
        return false;
      }
    },
  });
  sleep(1);
}
