import Inputmask from 'inputmask'
import Swiper from 'swiper'

const questions = document.querySelectorAll('.faq__item')
const popUpBtn = document.querySelectorAll('.record')
const popUpRecord = document.querySelector('.popUp__record')
const popUpThank = document.querySelector('.popUp__thank')
const closeBtnThank = document.querySelector('.popUp__thank svg')
const closeBtnRecord = document.querySelector('.popUp__record svg')
const popUpRecordBtn = document.querySelector('.popUp__record-btn')
const burgerBtn = document.querySelector('.header__burger')
const burgerMenu = document.querySelector('.burger')
const burgerLink = document.querySelectorAll('.burger__nav-link')
const burgerClose = document.querySelectorAll('.burger-wrapper svg')
const sertificats = document.querySelectorAll('.about__sertificat')



function addScrollBlock() {
	document.body.classList.add('scroll-block')
}
function removeScrollBlock() {
	document.body.classList.remove('scroll-block')
}
sertificats.forEach(sertificat => {
	sertificat.addEventListener('click', () => {
		sertificat.classList.toggle('active')
	})
})

burgerClose.forEach(closeBtn => {
	closeBtn.addEventListener('click', () => {
		burgerMenu.close()
		removeScrollBlock() // Также стоит убрать блокировку скролла
	})
})
burgerLink.forEach(link => {
	link.addEventListener('click', () => {
		burgerMenu.close()
		removeScrollBlock()
	})
})
questions.forEach(question => {
	question.addEventListener('click', () => {
		question.classList.toggle('active')
	})
})
burgerBtn.addEventListener('click', () => {
	if (burgerMenu.open) {
		burgerMenu.close()
		removeScrollBlock()
	} else {
		burgerMenu.show()
		addScrollBlock()
	}
})

popUpBtn.forEach(btn => {
	btn.addEventListener('click', () => {
		addScrollBlock()
		popUpRecord.showModal()
	})
})

closeBtnRecord.addEventListener('click', () => {
	removeScrollBlock()
	popUpRecord.close()
})

closeBtnThank.addEventListener('click', () => {
	removeScrollBlock()
	popUpThank.close()
})

// Исправленный обработчик
popUpRecordBtn.addEventListener('click', e => {
	e.preventDefault()
	popUpRecord.close()
	popUpThank.showModal()
})

Inputmask({
	mask: '+7 (999) 999-99-99',
	showMaskOnHover: false,
	placeholder: '_',
}).mask(document.getElementById('phone'))

new Swiper('.')
const swiper1 = new Swiper('.problems-slider', {
	slidesPerView: 'auto',
	spaceBetween: 20,
	autoplay: {
		delay: 5000,
		disableOnInteraction: false,
	},
	navigation: {
		// важно: маленькая буква "n"
		nextEl: '.swiper-button-next',
		prevEl: '.swiper-button-prev',
	},
})
