function _getVal(id){
	var el = document.getElementById(id);
	if(!el){
		alert("页面元素 #" + id + " 未找到！");
		return NaN;
	}
	var val = parseInt(el.value, 10);
	if(isNaN(val)){
		alert("输入的数量不是有效数字！");
		return NaN;
	}
	return val;
}

function _setVal(id, val){
	var el = document.getElementById(id);
	if(!el){
		alert("页面元素 #" + id + " 未找到！");
		return;
	}
	el.value = val;
}

function _1jiayi(){
	var num1 = _getVal('num1');
	var num2 = _getVal('num2');
	if(isNaN(num1) || isNaN(num2)) return;

	num1 = num1 + 1;
	_setVal('num1', num1);
	_setVal('price1', 550 * num1);
	_setVal('total', 550 * num1 + 250 * num2);
}

function _1jianyi(){
	var num1 = _getVal('num1');
	var num2 = _getVal('num2');
	if(isNaN(num1) || isNaN(num2)) return;

	if(num1 > 0){
		num1 = num1 - 1;
		_setVal('num1', num1);
		_setVal('price1', 550 * num1);
	}
	_setVal('total', 550 * num1 + 250 * num2);
}

function _2jiayi(){
	var num1 = _getVal('num1');
	var num2 = _getVal('num2');
	if(isNaN(num1) || isNaN(num2)) return;

	num2 = num2 + 1;
	_setVal('num2', num2);
	_setVal('price2', 250 * num2);
	_setVal('total', 550 * num1 + 250 * num2);
}

function _2jianyi(){
	var num1 = _getVal('num1');
	var num2 = _getVal('num2');
	if(isNaN(num1) || isNaN(num2)) return;

	if(num2 > 0){
		num2 = num2 - 1;
		_setVal('num2', num2);
		_setVal('price2', 250 * num2);
	}
	_setVal('total', 550 * num1 + 250 * num2);
}

function pay(){
	var mon = _getVal('total');
	if(isNaN(mon)){
		alert("订单金额无效，请检查购物车！");
		return;
	}
	if(mon <= 0){
		alert("购物车为空，请先添加商品！");
		return;
	}
	alert("已支付" + mon + "元，谢谢惠顾！");
}
