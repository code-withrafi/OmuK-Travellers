function SectionTitle({
title,
subtitle
}) {


return (

<div className="text-center mb-12">


<p className="text-[#9CB080] uppercase tracking-widest text-sm">

{subtitle}

</p>


<h2 className="mt-3 text-4xl md:text-5xl font-bold text-[#FFFAF3]">

{title}

</h2>


</div>

)

}


export default SectionTitle;