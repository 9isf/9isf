let divs = document.querySelectorAll('.img');
let dots = document.querySelectorAll('.dot');
let classes = ['img5', 'img1', 'img2', 'img3', 'img4'];
let index = 0;

//切换图片
const changeSwiper = () => {
    for (let i = 0; i < divs.length; i++) {
        divs[i].classList.remove(divs[i].classList[1]);
        divs[i].classList.add(classes[(i + index) % classes.length]);
    }

    for (let dot of dots) {
        dot.classList.remove('active');
    }

    dots[(index) % dots.length].classList.add('active');
}

//上一张
const prevImage = () => {
    if (index == 0) {

    } else {
        index--
        changeSwiper()
    }

}

//下一张
const nextImage = () => {
    index++
    changeSwiper()

}

//循环切换图片
setInterval(() => {
    changeSwiper()

    index = (index + 1) % classes.length;
}, 3000);