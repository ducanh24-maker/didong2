let currentQuestionIndex = 0;
let score = 0;
let isChecked = false;

const questions = [
    {
        question: "Mục tiêu chính của lập trình hướng lát cắt (AOP) là gì?",
        options: [
            "Tách biệt và mô-đun hóa các hành vi đan xen",
            "Giảm chi phí phần cứng trong phát triển phần mềm",
            "Tăng tốc độ thực thi trong tối ưu chương trình",
            "Đơn giản hóa giao diện người dùng trong chương trình"
        ],
        answers: [0]
    },
    {
        question: "Lý do chính khiến AOP được xem là một phương pháp bổ sung cho OOP trong phát triển phần mềm là gì?",
        options: [
            "Vì AOP xử lý hiệu quả các hành vi liên quan đến nhiều lớp mà OOP còn hạn chế",
            "Vì AOP thay thế hoàn toàn vai trò của OOP trong các dự án lớn",
            "Vì AOP cung cấp cú pháp mới giúp tăng tốc độ thực thi chương trình mà OOP còn hạn chế",
            "Vì AOP dễ học và dễ sử dụng hơn OOP trong mọi trường hợp"
        ],
        answers: [0]
    },
    {
        question: "Một trong những ưu điểm quan trọng của AOP là gì?",
        options: [
            "Giúp loại bỏ hoàn toàn các hành vi trùng lặp trong mã nguồn của chương trình",
            "Hạn chế sử dụng các thư viện của bên thứ ba",
            "Tự động hóa việc viết tài liệu kỹ thuật cho dự án",
            "Giảm sự rối rắm của mã bằng cách tách riêng các chức năng đan xen"
        ],
        answers: [3]
    },
    {
        question: "Khái niệm nào dưới đây phản ánh đúng bản chất của lập trình hướng cấu phần (COP)?",
        options: [
            "Là phương pháp tổ chức phần mềm theo hướng kết hợp các sự kiện độc lập",
            "Là kỹ thuật lập trình kết hợp giữa mạng neural và cấu trúc lặp",
            "Là cách tiếp cận tập trung vào tối ưu hóa thuật toán",
            "Là mô hình xây dựng phần mềm bằng cách lắp ráp các thành phần độc lập"
        ],
        answers: [3]
    },
    {
        question: "Trong mô hình lập trình hướng lát cắt (AOP), thuật ngữ “aspect” thường dùng để chỉ điều gì?",
        options: [
            "Một mô-đun mô tả các hành vi đan xen liên quan đến nhiều lớp",
            "Một giao diện lập trình dùng để mở rộng thư viện",
            "Một thành phần quản lý bộ nhớ động trong hệ thống",
            "Một biến đặc biệt trong lớp điều khiển giao diện của chương trình"
        ],
        answers: [0]
    },
    {
        question: "Điểm mạnh nổi bật của AOP trong thiết kế phần mềm phức tạp là gì?",
        options: [
            "Tự động hóa hoàn toàn quá trình viết mã và biên dịch",
            "Cho phép mô-đun hóa và quản lý các chức năng xuyên suốt nhiều lớp",
            "Loại bỏ hoàn toàn nhu cầu viết mã xử lý ngoại lệ trong thiết kế phần mềm",
            "Giảm dung lượng tệp thực thi khi triển khai hệ thống"
        ],
        answers: [1]
    },
    {
        question: "Dịch vụ SaaS trong điện toán đám mây cho phép người dùng làm gì?",
        options: [
            "Truy cập và sử dụng phần mềm thông qua điều khiển phần cứng từ xa",
            "Truy cập và sử dụng phần mềm thông qua sửa mã nguồn của phần mềm hệ điều hành",
            "Truy cập và sử dụng phần mềm thông qua trình duyệt mà không cần cài đặt",
            "Truy cập và sử dụng phần mềm thông qua thiết kế giao diện đồ họa động"
        ],
        answers: [2]
    },
    {
        question: "AOP loại bỏ hoàn toàn nhu cầu sử dụng kế thừa và đa hình trong phần mềm",
        options: ["Đúng", "Sai"],
        answers: [1]
    },
    {
        question: "Một trong những nhược điểm của AOP là phá vỡ tính đóng gói dữ liệu vốn có trong lập trình hướng đối tượng",
        options: ["Đúng", "Sai"],
        answers: [0]
    },
    {
        question: "AOP chỉ áp dụng được với các ứng dụng nhỏ và không thích hợp với hệ thống phức tạp",
        options: ["Đúng", "Sai"],
        answers: [1]
    },
    {
        question: "AOP cho phép đóng gói các hành vi liên quan đến nhiều lớp trong một hệ thống vào các mô-đun riêng biệt gọi là “lát cắt”",
        options: ["Đúng", "Sai"],
        answers: [0]
    },
    {
        question: "Đâu là hai yếu tố chính giúp SOA trở thành một kiến trúc linh hoạt và dễ mở rộng? (Chọn 2 phương án đúng nhất)",
        options: [
            "Các dịch vụ cần được xây dựng dưới dạng các lớp trong cùng một ứng dụng hướng đối tượng cụ thể",
            "Việc truyền dữ liệu giữa các dịch vụ phải thông qua cơ sở dữ liệu cục bộ dùng chung",
            "Dịch vụ trong SOA có thể được tìm kiếm, kết nối và tái sử dụng mà không cần biết chi tiết cài đặt bên trong",
            "Các dịch vụ có thể hoạt động độc lập và được triển khai trên các nền tảng khác nhau mà không cần thay đổi mã nguồn"
        ],
        answers: [2, 3]
    },
    {
        question: "Ba lợi ích tiêu biểu khi áp dụng lập trình hướng cấu phần (COP) là gì? (Chọn 3 phương án đúng nhất)",
        options: [
            "Tăng hiệu suất xử lý bằng cách ép toàn bộ thành phần vào bộ nhớ RAM khi khởi chạy",
            "Giảm thời gian phát triển nhờ khả năng lắp ráp các thành phần phần mềm sẵn có",
            "Hỗ trợ phát triển phân tán nhờ tính đóng gói và khả năng tích hợp thành phần linh hoạt",
            "Loại bỏ hoàn toàn các khâu kiểm thử khi thành phần đã được đóng gói",
            "Giảm đáng kể độ phụ thuộc giữa các phần của hệ thống nhờ sử dụng giao diện rõ ràng"
        ],
        answers: [1, 2, 4]
    },
    {
        question: "Những đặc điểm nào dưới đây làm nên sức mạnh của kiến trúc hướng dịch vụ (SOA)? (Chọn 3 phương án đúng nhất)",
        options: [
            "Cần cấu hình riêng biệt cho từng dịch vụ khi tích hợp vào hệ thống",
            "Các dịch vụ có thể được tái sử dụng trong nhiều ngữ cảnh khác nhau, giúp giảm chi phí phát triển",
            "Dịch vụ được truy cập qua giao thức chuẩn như HTTP hoặc SOAP, không phụ thuộc nền tảng",
            "Tất cả dịch vụ bắt buộc phải sử dụng cùng một định dạng dữ liệu để trao đổi",
            "Mỗi dịch vụ có thể được phát triển, triển khai và bảo trì độc lập với các phần còn lại"
        ],
        answers: [1, 2, 4]
    },
    {
        question: "SaaS được mô tả là gì trong ứng dụng thực tế?",
        options: [
            "Sử dụng phần mềm như Google Docs mà không cần cài đặt",
            "Kết hợp giữa tài nguyên đám mây riêng và công cộng",
            "Triển khai ứng dụng mà không cần quản lý máy chủ",
            "Thuê máy chủ ảo để cài hệ điều hành và lưu trữ dữ liệu"
        ],
        answers: [0]
    },
    {
        question: "Hybrid Cloud được mô tả là gì trong ứng dụng thực tế?",
        options: [
            "Sử dụng phần mềm như Google Docs mà không cần cài đặt",
            "Kết hợp giữa tài nguyên đám mây riêng và công cộng",
            "Triển khai ứng dụng mà không cần quản lý máy chủ",
            "Thuê máy chủ ảo để cài hệ điều hành và lưu trữ dữ liệu"
        ],
        answers: [1]
    },
    {
        question: "PaaS được mô tả là gì trong ứng dụng thực tế?",
        options: [
            "Sử dụng phần mềm như Google Docs mà không cần cài đặt",
            "Kết hợp giữa tài nguyên đám mây riêng và công cộng",
            "Triển khai ứng dụng mà không cần quản lý máy chủ",
            "Thuê máy chủ ảo để cài hệ điều hành và lưu trữ dữ liệu"
        ],
        answers: [2]
    },
    {
        question: "IaaS được mô tả là gì trong ứng dụng thực tế?",
        options: [
            "Sử dụng phần mềm như Google Docs mà không cần cài đặt",
            "Kết hợp giữa tài nguyên đám mây riêng và công cộng",
            "Triển khai ứng dụng mà không cần quản lý máy chủ",
            "Thuê máy chủ ảo để cài hệ điều hành và lưu trữ dữ liệu"
        ],
        answers: [3]
    },
    {
        question: "Kiến trúc hướng dịch vụ (SOA) cho phép các dịch vụ tương tác với nhau thông qua các giao thức chuẩn như ____",
        options: ["XML", "SOAP hoặc REST", "JSON", "HTTP"],
        answers: [1]
    },
    {
        question: "Trong lập trình hướng lát cắt (AOP), một đơn vị mô tả hành vi đan xen và được áp dụng lên nhiều điểm trong hệ thống được gọi là một ____",
        options: ["module", "aspect", "service", "component"],
        answers: [1]
    },
    {
        question: "Trong mô hình điện toán đám mây, mô hình cung cấp phần mềm như một dịch vụ được gọi là ____",
        options: ["IaaS", "PaaS", "SaaS", "Hybrid Cloud"],
        answers: [2]
    },
    {
        question: "Một đặc điểm quan trọng của các thành phần trong lập trình hướng cấu phần là khả năng hoạt động độc lập thông qua ____",
        options: ["giao diện định nghĩa rõ ràng", "mã nguồn mở", "thư viện bên thứ ba", "cơ sở dữ liệu dùng chung"],
        answers: [0]
    },
    {
        question: "Một dịch vụ trong SOA thường được triển khai dưới dạng mô-đun độc lập, có thể được triệu gọi qua mạng",
        options: ["Đúng", "Sai"],
        answers: [0]
    },
    {
        question: "SOA giúp các thành phần phần mềm có thể giao tiếp được với nhau mà không cần quan tâm đến nền tảng hệ điều hành hay ngôn ngữ lập trình",
        options: ["Đúng", "Sai"],
        answers: [0]
    },
    {
        question: "SOA yêu cầu mọi dịch vụ phải chạy trên cùng một server để đảm bảo tính đồng bộ",
        options: ["Đúng", "Sai"],
        answers: [1]
    },
    {
        question: "Trong SOA, các dịch vụ không thể được tìm kiếm hoặc tái sử dụng bởi các ứng dụng khác",
        options: ["Đúng", "Sai"],
        answers: [1]
    },
    {
        question: "SOA và điện toán đám mây đều hướng tới việc cung cấp dịch vụ độc lập, có thể tái sử dụng và tích hợp linh hoạt",
        options: ["Đúng", "Sai"],
        answers: [0]
    },
    {
        question: "COP chỉ đơn giản là một cách tiếp cận khác của OOP, không có khác biệt rõ ràng trong cách tổ chức phần mềm",
        options: ["Đúng", "Sai"],
        answers: [1]
    },
    {
        question: "AOP được xem là phần mở rộng bổ sung cho OOP, giúp giải quyết các hành vi khó kiểm soát trong các hệ thống lớn",
        options: ["Đúng", "Sai"],
        answers: [0]
    },
    {
        question: "Các phương pháp như AOP, COP, SOA chỉ áp dụng được trong các ứng dụng doanh nghiệp quy mô lớn, không phù hợp với ứng dụng nhỏ",
        options: ["Đúng", "Sai"],
        answers: [1]
    },
    {
        question: "Một trong những lý do khiến COP ngày càng được ưa chuộng trong kỹ nghệ phần mềm hiện đại là gì?",
        options: [
            "Vì nó loại bỏ hoàn toàn nhu cầu kiểm thử phần mềm",
            "Vì nó dễ tích hợp với các hệ thống phần cứng",
            "Vì nó cho phép giảm chi phí phát triển nhờ tái sử dụng các thành phần có sẵn",
            "Vì nó chỉ sử dụng một mô hình lập trình duy nhất trong suốt vòng đời sản phẩm"
        ],
        answers: [2]
    },
    {
        question: "SOA được xây dựng với mục tiêu chính là gì?",
        options: [
            "Loại bỏ vai trò của cơ sở dữ liệu trong hệ thống",
            "Tạo nên một mô hình lập trình có thể thay thế hoàn toàn hướng tiếp cận của OOP",
            "Hỗ trợ tích hợp các ứng dụng phân tán thông qua các dịch vụ độc lập",
            "Tăng tốc độ xử lý các truy vấn mạng"
        ],
        answers: [2]
    },
    {
        question: "Trong lập trình hướng cấu phần, các thành phần phần mềm thường được tổ chức như thế nào? (Chọn đáp án sai)",
        options: [
            "Mỗi thành phần là một mô-đun độc lập với nhau hoàn toàn",
            "Mỗi thành phần chứa toàn bộ mã nguồn của hệ thống",
            "Mỗi thành phần được viết bằng cùng một ngôn ngữ và có cùng kiến trúc với nhau",
            "Mỗi thành phần có giao diện rõ ràng và có thể tích hợp với thành phần khác"
        ],
        answers: [0, 3]
    },
    {
        question: "SOA hỗ trợ việc phát triển hệ thống như thế nào?",
        options: [
            "Bằng cách viết mã độc lập với yêu cầu nghiệp vụ",
            "Bằng cách kết hợp các dịch vụ nhỏ lẻ để hình thành ứng dụng lớn",
            "Bằng cách thay thế cơ sở dữ liệu bằng tệp văn bản",
            "Bằng cách xây dựng lại toàn bộ phần mềm từ đầu để hình thành ứng dụng lớn"
        ],
        answers: [1]
    },
    {
        question: "Component được mô tả là gì trong ứng dụng thực tế?",
        options: [
            "Mô-đun phần mềm có giao diện rõ ràng và chức năng độc lập",
            "Một phần mã xử lý các hành vi xuyên suốt",
            "Đơn vị nghiệp vụ có thể gọi từ xa thông qua các chuẩn giao tiếp",
            "Máy chủ, bộ nhớ, phần mềm được cung cấp qua nền tảng đám mây"
        ],
        answers: [0]
    },
    {
        question: "Aspect được mô tả là gì trong ứng dụng thực tế?",
        options: [
            "Mô-đun phần mềm có giao diện rõ ràng và chức năng độc lập",
            "Một phần mã xử lý các hành vi xuyên suốt",
            "Đơn vị nghiệp vụ có thể gọi từ xa thông qua các chuẩn giao tiếp",
            "Máy chủ, bộ nhớ, phần mềm được cung cấp qua nền tảng đám mây"
        ],
        answers: [1]
    },
    {
        question: "Service được mô tả là gì trong ứng dụng thực tế?",
        options: [
            "Mô-đun phần mềm có giao diện rõ ràng và chức năng độc lập",
            "Một phần mã xử lý các hành vi xuyên suốt",
            "Đơn vị nghiệp vụ có thể gọi từ xa thông qua các chuẩn giao tiếp",
            "Máy chủ, bộ nhớ, phần mềm được cung cấp qua nền tảng đám mây"
        ],
        answers: [2]
    },
    {
        question: "Cloud resource được mô tả là gì trong ứng dụng thực tế?",
        options: [
            "Mô-đun phần mềm có giao diện rõ ràng và chức năng độc lập",
            "Một phần mã xử lý các hành vi xuyên suốt",
            "Đơn vị nghiệp vụ có thể gọi từ xa thông qua các chuẩn giao tiếp",
            "Máy chủ, bộ nhớ, phần mềm được cung cấp qua nền tảng đám mây"
        ],
        answers: [3]
    }
];

const startScreen = document.getElementById('start-screen');
const quizContainer = document.getElementById('quiz-container');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const checkBtn = document.getElementById('check-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const optionsDiv = document.getElementById('options');
const questionNumber = document.getElementById('question-number');
const totalQuestions = document.getElementById('total-questions');
const scoreDisplay = document.getElementById('score');
const finalScore = document.getElementById('final-score');
const totalPossible = document.getElementById('total-possible');

startBtn.addEventListener('click', startQuiz);
checkBtn.addEventListener('click', checkAnswer);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

function startQuiz() {
    startScreen.classList.remove('active');
    quizContainer.classList.add('active');
    totalQuestions.textContent = questions.length;
    loadQuestion();
}

function loadQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    optionsDiv.innerHTML = '';
    currentQuestion.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        optionElement.textContent = option;
        optionElement.setAttribute('data-index', index);
        optionElement.addEventListener('click', () => toggleSelection(index));
        optionsDiv.appendChild(optionElement);
    });
    questionNumber.textContent = currentQuestionIndex + 1;
    checkBtn.classList.remove('hidden');
    nextBtn.classList.add('hidden');
    isChecked = false;
    Array.from(optionsDiv.children).forEach(el => {
        el.classList.remove('selected', 'correct', 'incorrect');
    });
}

function toggleSelection(index) {
    if (isChecked) return; // Prevent selection after checking
    const optionElement = Array.from(optionsDiv.children).find(el => parseInt(el.getAttribute('data-index')) === index);
    if (optionElement) {
        optionElement.classList.toggle('selected');
    }
}

function checkAnswer() {
    if (isChecked) return; // Avoid re-checking
    isChecked = true;

    const currentQuestion = questions[currentQuestionIndex];
    const selectedIndices = Array.from(optionsDiv.getElementsByClassName('selected')).map(el => parseInt(el.getAttribute('data-index')));
    let isCorrect = true;

    // Check selected answers
    selectedIndices.forEach(selectedIndex => {
        if (!currentQuestion.answers.includes(selectedIndex)) {
            isCorrect = false;
            optionsDiv.children[selectedIndex].classList.add('incorrect');
        } else {
            optionsDiv.children[selectedIndex].classList.add('correct');
        }
    });

    // Check if all correct answers are selected
    currentQuestion.answers.forEach(answerIndex => {
        if (!selectedIndices.includes(answerIndex)) {
            isCorrect = false;
            optionsDiv.children[answerIndex].classList.add('incorrect');
        } else {
            optionsDiv.children[answerIndex].classList.add('correct');
        }
    });

    // Award point if all correct answers are selected and no incorrect ones
    if (isCorrect && selectedIndices.length === currentQuestion.answers.length) {
        score++;
        scoreDisplay.textContent = score;
    }

    checkBtn.classList.add('hidden');
    nextBtn.classList.remove('hidden');
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizContainer.classList.remove('active');
    resultScreen.classList.add('active');
    finalScore.textContent = score;
    totalPossible.textContent = questions.length;
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreDisplay.textContent = score;
    resultScreen.classList.remove('active');
    startScreen.classList.add('active');
}

console.log("Tổng số câu hỏi:", questions.length);