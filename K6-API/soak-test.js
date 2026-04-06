
import http from 'k6/http';
import { check, sleep } from 'k6';
export const options = {
  stages: [
    { duration: '2m', target: 30 }, 
    { duration: '20m', target: 30 }, 
    { duration: '2m', target: 0 },  
  ],
  thresholds: {
    'http_req_duration': ['avg<400', 'p(95)<800']
  }
}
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
