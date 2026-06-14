const fs = require('fs');
const path = require('path');

const scriptContent = fs.readFileSync(
  path.resolve(__dirname, '../Timberland/js/login_js.js'),
  'utf-8'
);

const globalEval = eval;
globalEval(scriptContent);

beforeEach(() => {
  jest.spyOn(window, 'alert').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('login_js — login', () => {
  test('login() calls alert with success message', () => {
    login();
    expect(window.alert).toHaveBeenCalledWith('登陆成功！');
  });

  test('login() calls alert exactly once', () => {
    login();
    expect(window.alert).toHaveBeenCalledTimes(1);
  });
});
