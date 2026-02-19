export function loginUser() {
return Promise.resolve({ token: 'fake-jwt-token' });
}


export function checkToken() {
return Promise.resolve(true);
}