function handsubmit(){
		var userName=document.forms[0].username.value;
		var password1=document.forms[0].password1.value;
		var password2=document.forms[0].password2.value;
		var mail=document.forms[0].mail.value;
		var age = document.forms[0].age.value;

		if(userName==null || userName==""){
			alert("用户名不能为空！！！");
			return false;
		}

		if(password1==null || password1==""){
			alert("密码不能为空！！！");
			return false;
		}

		if(password1.length<6){
			alert("密码不能少于6位！！！");
			return false;
		}

		if(password1!=password2){
			alert("密码输入不一致！！！");
			return false;
		}

		if(mail==null || mail=="" || mail.indexOf("@")<0){
			alert("请输入正确的邮箱地址！！！");
			return false;
		}

		if(age=="1"){
			alert("年龄不能为空！！！");
			return false;
		}

		alert("注册成功！！！");
		return true;
	}
