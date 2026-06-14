/**
 * Shopping Cart Utilities
 * Generic quantity increment/decrement handler that replaces the
 * duplicated _1jiayi/_1jianyi/_2jiayi/_2jianyi functions.
 */
var Cart = (function() {
    'use strict';

    var items = [
        { id: 'num1', priceId: 'price1', unitPrice: 550 },
        { id: 'num2', priceId: 'price2', unitPrice: 250 }
    ];

    function getQuantity(itemIndex) {
        return parseInt(document.getElementById(items[itemIndex].id).value, 10);
    }

    function setQuantity(itemIndex, value) {
        document.getElementById(items[itemIndex].id).value = value;
    }

    function updateItemPrice(itemIndex) {
        var qty = getQuantity(itemIndex);
        var item = items[itemIndex];
        document.getElementById(item.priceId).value = item.unitPrice * qty;
    }

    function updateTotal() {
        var total = 0;
        for (var i = 0; i < items.length; i++) {
            total += items[i].unitPrice * getQuantity(i);
        }
        document.getElementById('total').value = total;
    }

    function increment(itemIndex) {
        var qty = getQuantity(itemIndex);
        setQuantity(itemIndex, qty + 1);
        updateItemPrice(itemIndex);
        updateTotal();
    }

    function decrement(itemIndex) {
        var qty = getQuantity(itemIndex);
        if (qty > 0) {
            setQuantity(itemIndex, qty - 1);
            updateItemPrice(itemIndex);
        }
        updateTotal();
    }

    function pay() {
        var mon = document.getElementById('total').value;
        alert("已支付" + mon + "元，谢谢惠顾！");
    }

    return {
        increment: increment,
        decrement: decrement,
        pay: pay
    };
})();

// Backward-compatible global functions
function _1jiayi() { Cart.increment(0); }
function _1jianyi() { Cart.decrement(0); }
function _2jiayi() { Cart.increment(1); }
function _2jianyi() { Cart.decrement(1); }
function pay() { Cart.pay(); }
