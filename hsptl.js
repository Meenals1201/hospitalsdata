// //The structure perceived for patients' record in the hospital

// const hospital = {
//         "hospital name":"Trillium Health Partners",
//         "location":"mississauga",
//         "total patients in the emergency department":"176",
//         "patients":[
//             {
//                 "patient id":"pt100",
//                 "name":"Catherine Elliot",
//                 "date of birth":"1960-10-12",
//                 "symptoms":[
//                     "frequent urination",
//                     "increased thirst",
//                     "fatigue",
//                     "weight loss"]
//             },
//             {   "patient id":"pt120",
//                 "name":"Lawrence Fairholm",
//                 "date of birth":"1990-1-14",
//                 "symptoms":[
//                     "burry vision",
//                     "increased thirst",
//                     "infections"]
//             },
//             {   "patient id":"pt130",
//                 "name":"John McGrath",
//                 "date of birth":"1970-3-15",
//                 "symptoms":[
//                     "rectal pain",
//                     "fatigue",
//                     "fever",
//                     "chills"]

//             }
//         ]
        
// }

// console.log(hospital.patients.length);
// console.log(hospital.patients[0]);
// console.log(hospital.patients[0].symptoms);

// let newH1 = document.createElement("h1")
// newH1.textContent = "Trillium Health Partners"
// document.body.appendChild(newH1)

// function createNewElement(element, content){
//     let newElement = document.createElement(element)
//     newElement.textContent = content
//     document.body.appendChild(newElement)
// }

// createNewElement("p","Hostpital's location: Mississauga");
// createNewElement("p","Total patients in the emergency department: 176");

// function createUl(contentArray){
//     let newUl = document.createElement("ul")
//     for(let i=0; i<contentArray.length; i++){
//         let newLi = document.createElement("li");

//     for(let j=0; j<contentArray[i].symptoms.length; i++){

//         newUl.appendChild(newLi)
//         document.body.appendChild(newUl)  
//         newLi.textContent = contentArray[i].symptoms[j]
//         console.log(newUl);
//     }
//         //contentArray[i].symptoms return the complete list of syptms for all patients on receiving createUl(hospital.patients)

//     }
//     return newUl
// }

// createNewElement("h2","Patient pt100, Catherine Elliot");
// createNewElement("h2","Date of birth: 1960-10-12");
// let symptomsListp100 = createUl(hospital.patients[0])
// console.log(symptomsListp100);

// createNewElement("h2","Patient pt200, Lawrence Fairholm");
// createNewElement("h2","Date of birth: 1990-1-14");
// let symptomsListp200 = createUl(hospital.patients[1])
// console.log(symptomsListp200);

// createNewElement("h2","Patient pt300, John McGrath");
// createNewElement("h2","Date of birth: 1970-3-15");
// let symptomsListp300 = createUl(hospital.patients[2])
// console.log(symptomsListp300);

// let listbe = createUl(hospital.patients)
// console.log(listbe)



//part two names first trial code:

// function createList(contentArray){

//     let newUl = document.createElement("ul")

//     for(let i=0; i<contentArray.length; i++){
//         let newLi = document.createElement("li")
//         newLi.textContent = contentArray[i].name
//         newUl.appendChild(newLi)

//             let symptomsUl = document.createElement("ul")
//             for(let j=0; j<contentArray[i].symptoms.length; j++){
//                 let symptomsLi = document.createElement("li")
//                 symptomsLi.textContent = contentArray[i].symptoms[j]
//                 symptomsUl.appendChild(symptomsLi)
                   
//         }
//         newUl.appendChild(symptomsUl)
//     }
//     return newUl
// }

// let listBe = createList(hospital.patients)
// document.body.appendChild(listBe)



// function showPatients(dataArray){
//    let a = `<h1>${hospital["hospital name"]}</h1>`
//    let b = ""
//    let c = "";

//    for(let i=0; i<dataArray.patients.length; i++){

//     b += 
//     `<h2>
//     ${dataArray.patients[i].name},
//     ${dataArray.patients[i]
//     ["date of birth"]}</h2>`
    
//       c += `<ul>`
//         for(let j=0; j<dataArray.patients[i].symptoms.length; j++){
            
//           c +=  `<li>${dataArray.patients[i].symptoms[j]}</li>
//             `
//    }
// c += `</ul>`
//    }

  
// console.log(a+b+c);

// }
// showPatients(hospital);
