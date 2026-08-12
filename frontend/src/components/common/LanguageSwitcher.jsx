import { useTranslation } from "react-i18next";


function LanguageSwitcher(){


const {
i18n
}=useTranslation();



const changeLanguage=(lang)=>{

i18n.changeLanguage(lang);

}



return (

<div className="flex gap-3">


<button

onClick={()=>changeLanguage("en")}

className="text-[#FFFAF3]"

>

EN

</button>



<button

onClick={()=>changeLanguage("bn")}

className="text-[#FFFAF3]"

>

বাংলা

</button>


</div>

)

}


export default LanguageSwitcher;