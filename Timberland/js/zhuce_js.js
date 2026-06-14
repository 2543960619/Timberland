function sanitizeInput(str) {
	var div = document.createElement('div');
	div.appendChild(document.createTextNode(str));
	return div.innerHTML;
}

function isValidEmail(email) {
	var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return re.test(email);
}

function handsubmit(){
	var userName = document.forms[0].username.value.trim();
	var password1 = document.forms[0].password1.value;
	var password2 = document.forms[0].password2.value;
	var email = document.forms[0].mail.value.trim();
	var age = document.forms[0].age.value;

	if(userName === ""){
		alert("用户名不为空！！！");
		return false;
	}

	if(userName.length < 2 || userName.length > 20){
		alert("用户名长度应为2-20个字符！");
		return false;
	}

	if(/[<>"'&;]/.test(userName)){
		alert("用户名包含非法字符！");
		return false;
	}

	if(password1.length < 6){
		alert("密码不能少于6位！！！");
		return false;
	}

	if(password1.length > 128){
		alert("密码长度不能超过128位！");
		return false;
	}

	if(password1 !== password2){
		alert("密码输入不一致！！！");
		return false;
	}

	if(!isValidEmail(email)){
		alert("请输入正确的邮箱地址！！！");
		return false;
	}

	if(age === "1"){
		alert("年龄不能为空！！！");
		return false;
	}

	alert("注册成功！！！");
	return true;
}
