
// ოთხი საწყისი ცვლადი
const bookRaw = '   the little prince  ';
const sentence = 'JavaScript is fun and JavaScript is everywhere';
const phoneRaw = ' 599-12-34-56 ';
const postTitle = '  My First JavaScript Project ';


// ნაწილი 1 — წიგნის სათაური

console.log(`===== ნაწილი 1 =====`);

const book = bookRaw.trim();
const bookTitle = book[0].toUpperCase() + book.slice(1);

console.log(`სათაური: ${bookTitle}`);
console.log(`ყდაზე: ${book.toUpperCase()}`);
console.log(`სიმბოლოები: ${book.length}`);


// ნაწილი 2 — წინადადების სტატისტიკა

console.log(`===== ნაწილი 2 =====`);

const words = sentence.split(' ');
const firstWord = words[0];
const javascriptCount = sentence.split('JavaScript').length - 1;
const shortSentence = sentence.replaceAll('JavaScript', 'JS');

console.log(`სიტყვები: ${words.length}`);
console.log(`პირველი სიტყვა: ${firstWord}`);
console.log(`JavaScript გვხვდება: ${javascriptCount}-ჯერ`);
console.log(`მოკლედ: ${shortSentence}`);

// Bonus — ბოლო სიტყვა
console.log(`ბოლო სიტყვა: ${words[words.length - 1]}`);


// ნაწილი 3 — ტელეფონის ნომერი

console.log(`===== ნაწილი 3 =====`);

const digits = phoneRaw.trim().replaceAll('-', '').replaceAll(' ', '');

console.log(`ციფრები: ${digits} (${digits.length})`);

const formattedPhone = `+995 ${digits.slice(0, 3)} ${digits.slice(3, 5)} ${digits.slice(5, 7)} ${digits.slice(7, 9)}`;

const hiddenPhone = `*** ** ** ${digits.slice(-2)}`;

console.log(`ფორმატით: ${formattedPhone}`);
console.log(`დამალული: ${hiddenPhone}`);


// ნაწილი 4 — ბლოგის ბმული

console.log(`===== ნაწილი 4 =====`);

const slug = postTitle.trim().toLowerCase().replaceAll(' ', '-');

console.log(`slug: ${slug}`);
console.log(`ბმული: https://example.com/blog/${slug}`);


// ნაწილი 5 — პოსტის შემოწმება

console.log(`===== ნაწილი 5 =====`);

const postRaw = prompt('დაწერე პოსტი:');
const post = postRaw.trim();

const postWords = post.split(' ');
const remaining = 280 - post.length;
const preview = `${post.slice(0, 20)}...`;
const hasHashtag = post.includes('#');

console.log(`სიმბოლოები: ${post.length} / 280`);
console.log(`დარჩა: ${remaining}`);
console.log(`სიტყვები: ${postWords.length}`);
console.log(`პრევიუ: ${preview}`);
console.log(`ჰეშთეგი აქვს: ${hasHashtag}`);

alert(`პოსტი მზადაა: ${post.length} სიმბოლო.`);
