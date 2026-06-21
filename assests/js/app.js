const cl = console.log;
const moviecontainer = document.getElementById('moviecontainer')
const showbtn = document.getElementById('showbtn')
const backdrop = document.getElementById('backdrop')
const movieModel = document.getElementById('movieModel')
const close1 =[...document.querySelectorAll('.closebtn')]
const movie = document.getElementById('movie')
const MovieName = document.getElementById('MovieName')
const movieImg = document.getElementById('movieImg')
const movieDescription = document.getElementById('movieDescription')
const movieRating = document.getElementById('movieRating')
const addmovie = document.getElementById('addmovie')
const updatemovie = document.getElementById('updatemovie')
const spinner = document.getElementById('spinner')

let base_url = `https://crud-b-21-default-rtdb.asia-southeast1.firebasedatabase.app`

let moviesArr =[]

function snackbar(msg,icon){
    swal.fire({
        title : msg,
        icon : icon,
        timer : 2000
    })
}

function tooltip(){
    $(function () {
        $('[data-toggle="tooltip"]').tooltip()
    })
}

function makeApicall(method,url,body=null,successcb,errorcb){
    spinner.classList.remove('d-none')
    let xhr = new XMLHttpRequest()
    xhr.open(method,url)
    xhr.send(body?JSON.stringify(body):null)
    xhr.onload  =function (){
        if(xhr.status >= 200 && xhr.status <= 299){
            let res = JSON.parse(xhr.response)
            if(method == 'GET'){
                successcb(res)
            }else if(method == 'POST'){
                body.id = res.name
                successcb(body)
            }else if (method == 'PUT' || method == 'PATCH'){
                successcb(res)
            }else{
                successcb()
            }
        }else{
            let err = JSON.parse(xhr.response)
            errorcb(err,'error')
        }
        spinner.classList.add('d-none')

    }
}

function fetchmovies(){
    let post_url = `${base_url}/movies.json`

    makeApicall('GET',post_url,null,templating,snackbar)

}

fetchmovies()

function badgecolor(rating){
  if(rating >=4){
    return 'badge-success'
  }else if(rating >=3){
    return 'badge-warning'
  }else{
    return 'badge-danger'
  }

}

function templating(res){
    movieArr= Object.values(res)
  let result =``
    movieArr.reverse()
  movieArr.forEach(ele =>{
      result +=`<div class="col-md-3" id=${ele.id}>
				<div class="card moviecard">
					<div class="card-header d-flex justify-content-between align-items-center" data-toggle="tooltip" data-placement="top" title="${ele.movieName}">
						<h2>${ele.movieName}</h2>
						<span class="badge ${badgecolor(ele.movieRating)}">${ele.movieRating}</span>
					</div>
					<div class="card-body">
						<figure>
							<img src=${ele.movieImg}
							 alt="${ele.movieName}"
							 title="${ele.movieName}">
							<figcaption>
								<h4>${ele.movieName}</h4>
								<p>${ele.movieDesciption}</p>
							</figcaption>
						</figure>
					</div>
					<div class="card-footer d-flex justify-content-between align-items-center">
						<button class="btn btn-sm ntflx-secondary-btn" onclick="onedit('${ele.id}')">Edit</button>
						<button class="btn btn-sm ntflx-primary-btn" onclick ="OnRemove('${ele.id}')">Remove</button>

			
					</div>
				</div>
			</div>`
  })

  moviecontainer.innerHTML = result
  tooltip()
}

function onshowhandl(){

  backdrop.classList.toggle('active')
  movieModel.classList.toggle('active')
  movie.reset()
  addmovie.classList.remove('d-none')
 updatemovie.classList.add('d-none')
  

}

function onsubmithandl(ele){
    ele.preventDefault()
    let newMovie = {
        movieName : MovieName.value,
        movieDesciption : movieDescription.value,
        movieImg : movieImg.value,
        movieRating : movieRating.value
    }

    let post_url = `${base_url}/movies.json`

    makeApicall('POST',post_url,newMovie,createCardONUI,snackbar)
    tooltip()


}

function createCardONUI(res){
    let div = document.createElement('div')
    div.className = `col-md-3`
    div.id = res.id

    div.innerHTML =`<div class="card moviecard">
					<div class="card-header d-flex justify-content-between align-items-center" data-toggle="tooltip" data-placement="top" title="${res.movieName}">
						<h2>${res.movieName}</h2>
						<span class="badge ${badgecolor(res.movieRating)}">${res.movieRating}</span>
					</div>
					<div class="card-body">
						<figure>
							<img src=${res.movieImg}
							 alt="${res.movieName}"
							 title="${res.movieName}">
							<figcaption>
								<h4>${res.movieName}</h4>
								<p>${res.movieDesciption}</p>
							</figcaption>
						</figure>
					</div>
					<div class="card-footer d-flex justify-content-between align-items-center">
						<button class="btn btn-sm ntflx-secondary-btn" onclick="onedit('${res.id}')">Edit</button>
						<button class="btn btn-sm ntflx-primary-btn" onclick ="OnRemove('${res.id}')">Remove</button>

			
					</div>
				</div>`

    moviecontainer.prepend(div)
    movie.reset()
    snackbar(`The New Movie With Id ${res.id} is Added Successfully`,'success')
    onshowhandl()
}

function onedit(ele){
    let editId = ele
    localStorage.setItem('EditId',editId)
    let editURL = `${base_url}/movies/${editId}.json`
    makeApicall('GET',editURL,null,Patchdata,snackbar)
}

function Patchdata(res){
    onshowhandl()
    MovieName.value = res.movieName
    movieImg.value = res.movieImg
    movieDescription.value = res.movieDesciption
    movieRating.value = res.movieRating
     
    addmovie.classList.add('d-none')
    updatemovie.classList.remove('d-none')

}

function onupdatehandl(){
    let updateId = localStorage.getItem('EditId')
    let updateObj ={
        movieName : MovieName.value,
        movieDesciption : movieDescription.value,
        movieImg : movieImg.value,
        movieRating : movieRating.value,
        id : updateId
    }
    let updateURL = `${base_url}/movies/${updateId}.json`
    makeApicall('PUT',updateURL,updateObj,updateOnUI,snackbar)
    tooltip()

}

function updateOnUI(res){
    let updateId = localStorage.getItem('EditId')

    let div = document.getElementById(updateId)
    div.innerHTML =`<div class="card moviecard">
					<div class="card-header d-flex justify-content-between align-items-center" data-toggle="tooltip" data-placement="top" title="${res.movieName}">
						<h2>${res.movieName}</h2>
						<span class="badge ${badgecolor(res.movieRating)}">${res.movieRating}</span>
					</div>
					<div class="card-body">
						<figure>
							<img src=${res.movieImg}
							 alt="${res.movieName}"
							 title="${res.movieName}">
							<figcaption>
								<h4>${res.movieName}</h4>
								<p>${res.movieDesciption}</p>
							</figcaption>
						</figure>
					</div>
					<div class="card-footer d-flex justify-content-between align-items-center">
						<button class="btn btn-sm ntflx-secondary-btn" onclick="onedit('${res.id}')">Edit</button>
						<button class="btn btn-sm ntflx-primary-btn" onclick ="OnRemove('${res.id}')">Remove</button>

			
					</div>
				</div>`

    onshowhandl()
    
    snackbar(`The Movie ${res.movieName} Is Updated Successfully`,'success')
}

function OnRemove(ele){
    let removeId = ele
    localStorage.setItem('RemoveId',removeId)
    Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            let removeUrl = `${base_url}/movies/${removeId}.json`

            makeApicall('DELETE',removeUrl,null,removeOnUI,snackbar)
        }
    });
}

function removeOnUI(){
    let removeId = localStorage.getItem('RemoveId')

    document.getElementById(removeId).remove()
    snackbar(`The Movie With Id ${removeId} is Removed!!`,'success')
}

showbtn.addEventListener('click',onshowhandl)
close1.forEach(ele =>{
  ele.addEventListener('click',onshowhandl)
})

movie.addEventListener('submit',onsubmithandl)
updatemovie.addEventListener('click',onupdatehandl)
movie.addEventListener('submit',onsubmithandl)
updatemovie.addEventListener('click',onupdatehandl)














































































































