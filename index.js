console.log("abdull")
let a=15;
let b=10;
console.log(b**a);
console.log(++a);
console.log(a++);
console.log(a);
a+=5;
console.log(a);
console.log(10 !== 10);

let age=3;
let status1=(age>18)?'i can vote':'i cannot vote';
console.log(status1)

let ans=(true && " ");
console.log(ans);

ans=!(true);
console.log(ans);


console.log(2 & 3);
console.log(6^3);
console.log(~(0));
console.log(10<<2);

 age=53;
 if(age>18){
    console.log("can vote");
 }
 else{
    console.log("can not vote");
 }

 let num=5;

 if(num==1){
    console.log('a')
 }
 else if(num==2){
    console.log('b')
 }
 else if(num==4){
    console.log('z')

 }
 else{
    console.log('error')
 }

 num=2;
 switch(num){
    case 1: console.log('a')
    case 2: console.log('b')
    break
    case 3: console.log('c')
    case 4: console.log('d')
    default: console.log('s')
 }

 console.log('acc')
  console.log('acc')
   console.log('acc')
    console.log('acc')

    for(let i=1; i<=10; i++)
    {
        console.log('abdullah')
    }

    for(let j=5; j>=1 ;j--)
    {
        console.log(j);
    }

    for(let k=1; k<=6; k++){
        if(k==4){
            continue
        }
        else{
            console.log(k)
        }
    }
    console.log("Abdullah Ahmed")

   let i=5
    while(i>=1){
        if(i==3){
            i--
            continue;
        }
        else
        console.log(i)
        i--
    }

    let m=10
    do{
        console.log("Ahmd")
        m++
    }while(m<=5)

let firstname=`abdulalh
ahmed`
console.log(firstname)
        console.log(typeof(firstname))

        let secondname= new String("Abd")
        console.log(secondname)

        let opt1="English "
        let opt2="Urdu "
        let finalans = `${opt1} ${opt2}`;
       let answ =opt1+opt2
       console.log(opt1+opt2)
       console.log(finalans)
       console.log(opt1.length)
       console.log(opt1.toUpperCase())
       console.log(opt1.toLowerCase())

       let stt= "ahmed"
       console.log(stt.substring(1 ,3))

       let sentence="My name is abdullah"
       console.log(sentence.split(" "))