const con = document.getElementById('container');
const arr=["img 1.jpg","img2.jpg","img 3.jpg","img 4.jpg"];

//text data
const titles =["The Dark Knight","The Perfect Strome","Like Stars on Earth","Heaven on Earth"];
const descs =[
    "Batman has a new foe, the joker who is an accomplished criminal hell-bent on decimating Gotham city. Together with Gordon and Harvey Dent, Batman struggles to thwart the joker before it is too late",
    "The crew of Andrea Gail, a fishing boat, along with captain Billy Tyne face a dreaded of surviving an intense thunderstrome after venturing out for a late season fishing expedition",
    "Cobb steals information from his targets by entering their dreams. He is wanted for his alleged role in his wife's murder and his only chance at redemption is to perform a nearly impossible task",
    "Christopher McCandless, a top student and athelete, donates his savings and hitch-hikes to Alaska to live in the wildreness. Along the way, he faces numerous challenges and meets intresting people"
];
let i = 0;

document.getElementById("title").innerText= titles[i];
document.getElementById("desc").innerText = descs[i];


let changeimg=()=>{
    if(i==4)
    {
        i=0;
    }
    con.style.backgroundImage= `url('${arr[i]}')`;
    document.getElementById("title").innerText= titles[i];
    document.getElementById("desc").innerText = descs[i];
    i++;
};
const img = document.getElementsByClassName('img');
console.log(img);
i=0;
let next=()=>{
    img[i].classList.remove('active');
    i++;
    if (i==arr.length)
    {
        i=0;
    }

    if(i==arr.length)
    {
        i=0;
    }
    img[i].classList.add('active');
}



let changeimgback = ()=>{
    if(i==0){
        i=4;
    }
    i--;
    con.style.backgroundImage=`url('${arr[i]}')`
    document.getElementById("title").innerText= titles[i];
    document.getElementById("desc").innerText = descs[i];
};
function showImage(index){
    i=index;
    con.style.backgroundImage=`url('${arr[i]}')`;
}

setInterval(changeimg,3000)

