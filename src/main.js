import { AppError } from './core/errors/app-error.js';
import { createErrorHandler } from './core/errors/error-handler.js';
import { createLogger } from './core/logger/logger.js';
import { bootstrap } from './app/app.js';


const logger = createLogger({ namespace: 'bootstrap'});
const errorHandler = createErrorHandler({ logger });


async function initApp() {
  try {
    logger.info('Application startup started.')
    await bootstrap();

  } catch (error) {
    logger.error('[App] Critical Bootstrap Failure:', error)

    const root = document.getElementById('app');

    if (root) {
     root.innerHTML = showStartErrorUI();
    }

  }
}

function showStartErrorUI () {
  return `
   <main style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;font-family:sans-serif;text-align:center;padding:20px;">
      <h1 style="color:#e11d48;margin-bottom:8px;">خطا در راه‌اندازی برنامه</h1>
      <p style="color:#64748b;max-width:420px;line-height:1.8;">
       متأسفانه در راه‌اندازی سیستم مشکلی پیش آمده است.
       لطفاً صفحه را رفرش کنید یا با پشتیبانی تماس بگیرید.
      </p>
    </main>
  `
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp, { once: true });
} else {
  initApp();
}



const now = new Date()
// console.log(now.toISOString('2026-12-03T12:27:03.540Z'));
// console.log(now.toISOString());
// console.log(now.toLocaleString());


const b = new Date().toISOString()

const m = new Date(b)

console.log(m);

console.log(Intl);
const x = Intl.DateTimeFormat

console.log(x.toLocaleString());


// const clockElement = document.querySelector('#user-clock');

// if (!clockElement) {
//   throw new Error('Clock element was not found.');
// }

// const timeFormatter = new Intl.DateTimeFormat('usa-EN', {
//   hour: '2-digit',
//   minute: '2-digit',
//   second: '2-digit',
//   hourCycle: 'h23',
// });


// function updateClock() {
//   const now = new Date();

//   clockElement.textContent = timeFormatter.format(now);

//   clockElement.dateTime = now.toISOString();
// }

// updateClock();

// const clockIntervalId = setInterval(updateClock, 1000);












// const ROOT_ID = 'app';

// const logger = createLogger({ namespace: 'bootstrap' });

// const errorHandler = createErrorHandler({ logger });

// function bootstrap() {
//   const root = document.getElementById(ROOT_ID);

//   if (!root) {
//     throw new AppError('Application root element was not found.', {
//       code: 'ROOT_ELEMENT_NOT_FOUND',
//       details: { selector: `#${ROOT_ID}` },
//       recoverable: false,
//     });
//   }

//   return root;
// }

// async function initApp() {
//   try {
//     logger.info('Application startup started.');

//     const root = await bootstrap();

//     logger.info('Application startup checks completed.', {
//       rootId: root.id,
//     });
//   } catch (error) {
//     errorHandler.handleFatal(error);
//   }
// }

// void initApp();




// ببین یه سوال : مثلا تو یه پروژه دارم لاگر طراحی میکنم ، خب منطقی نیست اصلا که لاگی که از رفتار هر کاربر میاد با ساعت منطقه خودش باشه ، چون من میخوام به عنوان توسعه دهنده و نگهدارنده سایت لاگ هارو بخونم و مشکلات رو برطرف کنم دیگه 
// اینکه بر اساس مثلا منطقه خودم ایران هم بذارم منطقی نیست ، چون ممکن بعدا پروژه بین المللی بشه و کلا وظیفه ما اینکه پروژه قابل توسعه بسازیم دیگه

// اما برای خودمم اینکه هر لاگ رو بیام ساعتشو تبدیل کنم کلی الکی وقتم رو میگیره دیگه 
// به نظرت اینکه برای ثبت لاگرها یه ساعت واحد مثل همین لاگر الان داشته باشیم ، اما تنظیم کنم لاگ هایی که برای خودم میاد و خودم میخوام چک کنم برای راحتی کار خودم یه تبدیل به ساعت کشور خودمم باشه که با یه نگاه بفهمم گزارش چه زمانیه و نیاز به تبدیل های الکی نباشه ، مثلا اینجوری بسازم :
// ```js
// const b = new Date().toISOString()

// const m = new Date(b)
// ```
// این دقیقا b همون ساعت واحد باشه و m هم مخصوص خودم باشهو هر توسعه دهنده ای 
// حالا کاری ندارم با اینکه آیا برای تبدیل بهترین راه رو انتخاب کردم یا نه ، هنوز پیام مربوط به تایم رو تا آخر نخوندم منظورم بیشتر معماریه اس
