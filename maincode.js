// function puissance(a,n){
//   return a**n;
// }
// x1 = prompt("saisir a:");
// x2 = prompt("saisir b:");

// console.log(puissance(x1,x2));

// function puissance2(a,n){
//   console.log(a**n)
// }
// puissance2(x1,x2)

// function verification(age){
//   if (age<18){
//    return "non permis"
// }
// else if (age>=18 && age<=40){
//   return "Bienvenue"
// }
// else{
//   return "verifiez avec l'admin"
// }
// }

// age = parseInt(prompt("Ecrire votre age : "))

// console.log(verification(age))


// function parity(a){
//   if (a % 2==0){
//     console.log("Paire")
//   }
//   else {
//     console.log("impaire")
//   }
// }

// x = parseInt(prompt("Ecrire le numero : "))

// parity(x)

// function positivity(x,y){
//   if (x>0 && y>0){
//     console.log("positive")
//   }
//   else{
//     console.log("negative")
//   }
// }
// x = parseInt(prompt("Ecrire le 1er numero : "))
// y = parseInt(prompt("Ecrire le 2ème numero : "))

// positivity(x,y)

// function equation(a,b,c){
//  const  delta = b**2-(4*a*c)
//   if (delta<0){
//     return"n'admet aucune solution"
//   }
//   if (delta>0){
//     s1=(-b-Math.sqrt(delta))/(2*a)
//     s2=(-b+Math.sqrt(delta))/(2*a)
//     return [s1,s2]
//   }
//   else if (delta==0){
//    return (-b)/(2*a)
//   }
// }
// a=parseInt(prompt("Ecrire le nombre a : "))
// b=parseInt(prompt("Ecrire le nombre b : "))
// c=parseInt(prompt("Ecrire le nombre c : "))
// console.log(equation(a,b,c))


// function calculatrice(a,b){
//   if (symbole=="+"){
//     return a+b
//   }
//   else if (symbole=="-"){
//     return a-b
//   }
//   else if (symbole=="/" && b != 0){
//     return a/b
//   }
//   else if (symbole=="*"){
//     return a*b
//   }
//   else if (b==0){
//     return "division par zero est impossible"
//   }
// }
// a=parseInt(prompt("Ecrire votre nombre a : "))
// b=parseInt(prompt("Ecrire votre nombre b : "))
// symbole=prompt("Ecrire votre symbole : ")
// console.log(calculatrice(a,b))

// cas switch case 

// function calculatrice(a,b){
//   switch (symbole){
//     case "+":
//     return a+b
//       break
//   case "-":
//     return a-b
//     break
//   case "/" && b != 0:
//     return a/b
//     break
//   case "*":
//     return a*b
//     break
//   default:
//     return "division par zero est impossible"
//     break
//   }
// }
// a=parseInt(prompt("Ecrire votre nombre a : "))
// symbole=prompt("Ecrire votre symbole : ")
// b=parseInt(prompt("Ecrire votre nombre b : "))
// console.log(calculatrice(a,b))




// const n=parseInt(prompt("Ecrire votre nombre : "))
// function factorielle(n){
//     if (n==0){
//         return 1
//     }
//     else if (n>0) {
//          i=1
//         p=1
//         while(i<=n){
//             p=p*i;
//             i+=1;
//         }
//         return p
//     }
   
// }
// console.log(factorielle(n))



// const x=parseInt(prompt("Ecrire votre nombre : "))
// function prem(x){
//     if (x<0){
//         return "Error"
//     }
//     else {
//        i=2
//         while (i<x){
//             if (x%i==0){
//               return false  
//             }
//             i+=1    
//         }
//         return true
//     }

// }
// console.log(prem(x))

        // multiplication
// N=parseInt(prompt("Ecrire votre nombre : "))
// function multiplication(N){
//     c=0
//     i=1
//     while (i<=10){
//         console.log(N + " x " + i + " = " + N * i)
//         i++
//     }
  
// }
// console.log(multiplication(N))


// x=parseInt(prompt("saisir votre nombre : "))
// function parfait(x){
//     sum=0
//     i=1
//     while(i<x){
//         if (x%i==0){
//             sum+=i
//         }
//         i++
//     }
//      if (sum==x){
//             return true
//         }
//         else{
//             return false
//         }
// }
// console.log(parfait(x))



// suite de fibonacci

// const f=parseInt(prompt("Ecrire votre nombre : "))
// function fibo(f){
//         a=0
//         b=1
//         while (a<=f){
//            console.log(a)
//                 suivant=a+b
//                 a=b
//                 b=suivant  
//         }
//         return f
// }
// console.log(fibo(f))


// nombre de note a saisir 

// n=parseInt(prompt("combien de note ? : "))
// sum=0
// for(i=1; i<=n; i++){
//       do {
//               note=parseFloat(prompt("Insérer la note " +i +" : " ))
//         }while (note<0 || note>20)
//         sum = sum+note
// }
//         moyenne=sum/n
// console.log("Moyenne : " + moyenne)


// tableau 
// tab1=[1,6,3,9,10]
// for (x in tab1) {
//     console.log("position " + x + " : valeur " + tab1[x])
// }


//  table = [2, 3, 4, 5, 8, 10, 12, 13, 18]
//  sum = 0

// for ( x in table) {
//     if (table[x] % 2 == 0) {
//         sum = sum + table[x]
//     }
// }

// console.log(sum)


// table = [2, 3, 4, 5, 8, 10, 12, 13, 18]
//  sum = 0

// for ( valeur of table) {
//     if (valeur % 2 == 0) {
//         sum = sum + valeur
//     }
// }

// console.log(sum)


// Exercice objects 

//  Personne = {
//         Nom : "" ,
//         year : "",
// age : function (a){
//         return 2026-a
// }
// }
// Personne["Nom"]="Sam"
// console.log(Personne.Nom)
// Personne["year"] = 2004
// console.log(Personne.age(Personne.year))


// exercise rectangle

// rectangle = {
//         largeur : "",
//         longueur : "",
//         surface : function(largeur, longueur){
//                 return longueur * largeur
//         }
// }
// rectangle["largeur"] = 4
// rectangle["longueur"] = 5
// console.log(rectangle.surface(rectangle.largeur, rectangle.longueur))



// exercice mini système bancaire
// var solde = 3030
// compte_bancaire = {
//         Nom_client : "",
//         solde : solde,
//         verifier_le_solde : function () {
//                 return this.solde
//         },
//         retirer : function () {
//                 let x = parseInt(prompt("Combien voulez-vous retirer : "))
//                 if (x > this.solde) {
//                         console.log("Insuffisant")
//                 }
//                 else {
//                         this.solde = this.solde - x
//                         console.log("Retrait de " + x + " effectué")
//                 }
//         }
// }

// console.log(compte_bancaire.verifier_le_solde())   
// compte_bancaire.retirer()
// console.log(compte_bancaire.verifier_le_solde())  



// avec do while

// var solde = 3030
// compte_bancaire = {
//         Nom_client : "",
//         solde : solde,
//         verifier_le_solde : function () {
//                 return this.solde
//         },
//         retirer : function () {
//                 let x
//                 do {
//                         x = parseInt(prompt("Combien voulez-vous retirer : "))
//                 } while (x < 100 || x > this.solde && x>99)
//                 this.solde -= x
//                 return this.solde
//         }
// }
// compte_bancaire["Nom_client"] = "Sam"
// console.log(compte_bancaire.verifier_le_solde())
// console.log(compte_bancaire.retirer())