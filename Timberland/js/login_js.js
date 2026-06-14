function login(){
	var username = document.forms[0].username.value;
	var password = document.forms[0].password1.value;

	if(!username || username.trim() === ""){
		alert("请输入用户名！");
		return false;
	}
	if(!password || password.trim() === ""){
		alert("请输入密码！");
		return false;
	}
	if(password.length < 6){
		alert("密码不能少于6位！");
		return false;
	}

	alert("登陆成功！");
	return true;
}
