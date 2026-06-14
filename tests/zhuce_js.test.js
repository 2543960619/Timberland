const fs = require('fs');
const path = require('path');

const scriptContent = fs.readFileSync(
  path.resolve(__dirname, '../Timberland/js/zhuce_js.js'),
  'utf-8'
);

const globalEval = eval;
globalEval(scriptContent);

function setupDOM(overrides = {}) {
  const defaults = {
    username: 'testuser',
    password1: 'password123',
    password2: 'password123',
    mail: 'test@example.com',
    age: '2',
  };
  const vals = { ...defaults, ...overrides };

  document.body.innerHTML = `
    <form name="regForm">
      <input type="text" name="username" value="${vals.username}" />
      <input type="password" name="password1" value="${vals.password1}" />
      <input type="password" name="password2" value="${vals.password2}" />
      <input type="text" name="mail" value="${vals.mail}" />
      <select name="age">
        <option value="1"${vals.age === '1' ? ' selected' : ''}>--</option>
        <option value="2"${vals.age === '2' ? ' selected' : ''}>1~20</option>
        <option value="3"${vals.age === '3' ? ' selected' : ''}>21~40</option>
        <option value="4"${vals.age === '4' ? ' selected' : ''}>40+</option>
      </select>
    </form>
  `;

  // jsdom does not support form[name] dot-access; polyfill it
  const form = document.forms[0];
  ['username', 'password1', 'password2', 'mail', 'age'].forEach((name) => {
    Object.defineProperty(form, name, {
      get() { return this.elements.namedItem(name); },
      configurable: true,
    });
  });
}

beforeEach(() => {
  jest.spyOn(window, 'alert').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('zhuce_js — registration validation (handsubmit)', () => {
  test('alerts success when all fields are valid', () => {
    setupDOM();
    handsubmit();
    expect(window.alert).toHaveBeenCalledWith('注册成功！！！');
  });

  test('alerts error when username is empty', () => {
    setupDOM({ username: '' });
    handsubmit();
    expect(window.alert).toHaveBeenCalledWith('用户名不为空！！！');
  });

  test('alerts error when passwords do not match', () => {
    setupDOM({ password1: 'abc123', password2: 'xyz789' });
    handsubmit();
    expect(window.alert).toHaveBeenCalledWith('密码输入不一致！！！');
  });

  test('alerts error when password is shorter than 6 characters', () => {
    setupDOM({ password1: '123', password2: '123' });
    handsubmit();
    expect(window.alert).toHaveBeenCalledWith('密码不能少于6位！！！');
  });

  test('alerts error when email lacks @ symbol', () => {
    setupDOM({ mail: 'invalidemail' });
    handsubmit();
    expect(window.alert).toHaveBeenCalledWith('请输入正确的邮箱地址！！！');
  });

  test('alerts error when age is not selected (value "1")', () => {
    setupDOM({ age: '1' });
    handsubmit();
    expect(window.alert).toHaveBeenCalledWith('年龄不能为空！！！');
  });

  test('validation priority: username checked before password', () => {
    setupDOM({ username: '', password1: '123', password2: '456' });
    handsubmit();
    expect(window.alert).toHaveBeenCalledWith('用户名不为空！！！');
  });

  test('validation priority: password mismatch checked before length', () => {
    setupDOM({ password1: 'ab', password2: 'cd' });
    handsubmit();
    expect(window.alert).toHaveBeenCalledWith('密码输入不一致！！！');
  });

  test('validation priority: password length checked before email', () => {
    setupDOM({ password1: '123', password2: '123', mail: 'bad' });
    handsubmit();
    expect(window.alert).toHaveBeenCalledWith('密码不能少于6位！！！');
  });

  test('validation priority: email checked before age', () => {
    setupDOM({ mail: 'noemail', age: '1' });
    handsubmit();
    expect(window.alert).toHaveBeenCalledWith('请输入正确的邮箱地址！！！');
  });

  test('accepts email with @ at different positions', () => {
    setupDOM({ mail: 'a@b' });
    handsubmit();
    expect(window.alert).toHaveBeenCalledWith('注册成功！！！');
  });

  test('password of exactly 6 characters is accepted', () => {
    setupDOM({ password1: '123456', password2: '123456' });
    handsubmit();
    expect(window.alert).toHaveBeenCalledWith('注册成功！！！');
  });
});
