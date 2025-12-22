const form=document.getElementById("form");
        const user=document.getElementById("username");
        const pass=document.getElementById("password");
        //form
        form.addEventListener("submit",(e)=>{
            

            if(!(valiadation())){
                e.preventDefault();
            }
        })
        function valiadation(){
            const userval=user.value.trim();
            const passval=pass.value.trim();
            //preventdefault stoper
            let correct=true;
            if(userval===""){
                correct=false;
                geterror(user,"User Name Required!");
            }
            else if(userval.length<8){
                correct=false;
                geterror(user,"Minimum 8 character contain");
            }
            else{
                geterror(user,"");
            }
            //password validation
             if(passval===""){
                correct=false;
                geterror(pass,"password is Required!");
            }
            else if(passval.length<12){
                correct=false;
                geterror(pass,"Minimum 12 character contain");
            }
            else{
                geterror(pass,"");
            }
            
            return correct;
        }
        function geterror(element,message){
           const w1=element.parentElement;
           const w2=w1.querySelector(".error");
           w2.innerText=message;
        }