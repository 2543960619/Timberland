const fs = require('fs');
const path = require('path');

const scriptContent = fs.readFileSync(
  path.resolve(__dirname, '../Timberland/js/gouwuche_js.js'),
  'utf-8'
);

// Indirect eval runs in global scope, making function declarations available globally
const globalEval = eval;
globalEval(scriptContent);

function setupDOM() {
  document.body.innerHTML = `
    <input type="text" id="num1" value="1" />
    <input type="text" id="num2" value="1" />
    <input type="text" id="price1" value="550" />
    <input type="text" id="price2" value="250" />
    <input type="text" id="total" value="800" />
  `;
}

beforeEach(() => {
  setupDOM();
  jest.spyOn(window, 'alert').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('gouwuche_js — shopping cart', () => {
  describe('_1jiayi (item 1 increment)', () => {
    test('increments num1 from 1 to 2', () => {
      _1jiayi();
      expect(document.getElementById('num1').value).toBe('2');
    });

    test('updates price1 to 550 * new quantity', () => {
      _1jiayi();
      expect(document.getElementById('price1').value).toBe('1100');
    });

    test('updates total to reflect both items', () => {
      _1jiayi();
      expect(document.getElementById('total').value).toBe('1350');
    });

    test('increments multiple times correctly', () => {
      _1jiayi();
      _1jiayi();
      expect(document.getElementById('num1').value).toBe('3');
      expect(document.getElementById('price1').value).toBe('1650');
      expect(document.getElementById('total').value).toBe('1900');
    });
  });

  describe('_1jianyi (item 1 decrement)', () => {
    test('decrements num1 from 1 to 0', () => {
      _1jianyi();
      expect(document.getElementById('num1').value).toBe('0');
    });

    test('updates price1 to 0 when quantity reaches 0', () => {
      _1jianyi();
      expect(document.getElementById('price1').value).toBe('0');
    });

    test('does not decrement below 0', () => {
      _1jianyi();
      _1jianyi();
      expect(document.getElementById('num1').value).toBe('0');
    });

    test('updates total correctly after decrement', () => {
      _1jianyi();
      expect(document.getElementById('total').value).toBe('250');
    });

    test('decrement from higher quantity works', () => {
      document.getElementById('num1').value = '3';
      _1jianyi();
      expect(document.getElementById('num1').value).toBe('2');
      expect(document.getElementById('price1').value).toBe('1100');
    });
  });

  describe('_2jiayi (item 2 increment)', () => {
    test('increments num2 from 1 to 2', () => {
      _2jiayi();
      expect(document.getElementById('num2').value).toBe('2');
    });

    test('updates price2 to 250 * new quantity', () => {
      _2jiayi();
      expect(document.getElementById('price2').value).toBe('500');
    });

    test('updates total to reflect both items', () => {
      _2jiayi();
      expect(document.getElementById('total').value).toBe('1050');
    });

    test('increments multiple times correctly', () => {
      _2jiayi();
      _2jiayi();
      expect(document.getElementById('num2').value).toBe('3');
      expect(document.getElementById('price2').value).toBe('750');
      expect(document.getElementById('total').value).toBe('1300');
    });
  });

  describe('_2jianyi (item 2 decrement)', () => {
    test('decrements num2 from 1 to 0', () => {
      _2jianyi();
      expect(document.getElementById('num2').value).toBe('0');
    });

    test('does not decrement below 0', () => {
      _2jianyi();
      _2jianyi();
      expect(document.getElementById('num2').value).toBe('0');
    });

    test('updates total correctly after decrement', () => {
      _2jianyi();
      expect(document.getElementById('total').value).toBe('550');
    });

    test('decrement from higher quantity works', () => {
      document.getElementById('num2').value = '5';
      _2jianyi();
      expect(document.getElementById('num2').value).toBe('4');
      expect(document.getElementById('total').value).toBe('1550');
    });
  });

  describe('pay', () => {
    test('shows alert with total amount', () => {
      pay();
      expect(window.alert).toHaveBeenCalledWith('已支付800元，谢谢惠顾！');
    });

    test('shows updated total after item changes', () => {
      _1jiayi();
      pay();
      expect(window.alert).toHaveBeenCalledWith('已支付1350元，谢谢惠顾！');
    });
  });

  describe('cross-item interactions', () => {
    test('incrementing item 1 does not change item 2 quantity', () => {
      _1jiayi();
      expect(document.getElementById('num2').value).toBe('1');
    });

    test('incrementing item 2 does not change item 1 quantity', () => {
      _2jiayi();
      expect(document.getElementById('num1').value).toBe('1');
    });

    test('total is consistent after mixed operations', () => {
      _1jiayi();
      _2jiayi();
      _1jiayi();
      _2jianyi();
      // num1=3 (550*3=1650), num2=1 (250*1=250), total=1900
      expect(document.getElementById('total').value).toBe('1900');
    });
  });
});
