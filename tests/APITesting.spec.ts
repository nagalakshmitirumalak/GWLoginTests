
import { test, expect } from "@playwright/test"

test('Authenticated API call', async ({ request }) => {
  const response = await request.post('https://dev.techieassociates.com/pc/PolicyCenter.do', {
    data: {
      username: 'su',
      password: 'gw'
    }
  });
  
  expect(response.status()).toBe(200);
  console.log(response.status())
});


/*
import { test, expect } from '@playwright/test';

test('GET users API', async ({ request }) => {
  const response = await request.get('https://dev.techieassociates.com/pc/ws/gw/webservice/pc/pc1000/account/AccountAPI?WSDL', {
    headers: {
      Authorization: `b4f976572875b271cd3d70a90c115906f6548e00`
    }
  });
  expect(response.ok()).toBeTruthy();

  const account = await response.json();
  
});
*/