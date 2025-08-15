"use strict";
class Audience {
    constructor(name, email, phone) {
        this.id = Audience.idCounter++;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }
    getDetails() {
        return `ID: ${this.id},
                Tên: ${this.name},
                Email: ${this.email},
                SĐT: ${this.phone}`;
    }
}
Audience.idCounter = 1;
class Movie {
    constructor(title, genre, ticketPrice) {
        this.id = Movie.idCounter++;
        this.title = title;
        this.genre = genre;
        this.ticketPrice = ticketPrice;
        this.isShowing = false;
    }
    startShow() {
        this.isShowing = true;
    }
    stopShow() {
        this.isShowing = false;
    }
}
Movie.idCounter = 1;
class ActionMovie extends Movie {
    constructor(title, ticketPrice) {
        super(title, "Action", ticketPrice);
    }
    calculateTicketCost(quantity) {
        return this.ticketPrice * quantity;
    }
    getSpecialOffers() {
        return ["Bỏng ngô miễn phí", "Poster miễn phí"];
    }
    getMovieInfo() {
        return "Phim hành động";
    }
}
class ComedyMovie extends Movie {
    constructor(title, ticketPrice) {
        super(title, "Comedy", ticketPrice);
    }
    calculateTicketCost(quantity) {
        return this.ticketPrice * quantity * 0.9;
    }
    getSpecialOffers() {
        return ["Giảm 10% cho nhóm trên 4 người"];
    }
    getMovieInfo() {
        return "Phim hài nhẹ nhàng, vui nhộn";
    }
}
class AnimationMovie extends Movie {
    constructor(title, ticketPrice) {
        super(title, "Animation", ticketPrice);
    }
    calculateTicketCost(quantity) {
        return this.ticketPrice * quantity * 0.8;
    }
    getSpecialOffers() {
        return ["Giảm giá cho trẻ em dưới 12 tuổi"];
    }
    getMovieInfo() {
        return "Phim hoạt hình với hình ảnh sống động";
    }
}
class TicketBooking {
    constructor(audience, movie, quantity) {
        this.bookingId = TicketBooking.bookingIdCounter++;
        this.audience = audience;
        this.movie = movie;
        this.quantity = quantity;
        this.totalPrice = movie.calculateTicketCost(quantity);
    }
    getDetails() {
        return `ID: ${this.bookingId},
                Thông tin: ${this.audience.getDetails()},
                Phim: ${this.movie.title},
                Số lượng: ${this.quantity},
                Tổng giá tiền: ${this.totalPrice}`;
    }
}
TicketBooking.bookingIdCounter = 1;
class Cinema {
    constructor() {
        this.movies = [];
        this.audiences = [];
        this.bookings = [];
    }
    addMovie(movie) {
        this.movies.push(movie);
    }
    addAudience(name, email, phone) {
        const audience = new Audience(name, email, phone);
        this.audiences.push(audience);
        return audience;
    }
    bookTickets(audienceId, movieId, quantity) {
        const audience = this.findAudienceById(this.audiences, audienceId);
        const movie = this.findMovieById(this.movies, movieId);
        if (!audience || !movie || !movie.isShowing) {
            console.log("Không thể đặt vé: Khán giả hoặc phim không hợp lệ hoặc phim không đang chiếu.");
            return null;
        }
        const booking = new TicketBooking(audience, movie, quantity);
        this.bookings.push(booking);
        return booking;
    }
    cancelMovie(movieId) {
        const movie = this.findMovieById(this.movies, movieId);
        if (movie) {
            movie.stopShow();
            console.log(`Phim ${movie.title} đã ngừng chiếu.`);
        }
        else {
            console.log("Phim không tồn tại.");
        }
    }
    listShowingMovies() {
        const showingMovies = this.movies.filter(movie => movie.isShowing);
        if (showingMovies.length === 0) {
            console.log("Không có phim nào đang chiếu.");
        }
        else {
            console.log("Danh sách phim đang chiếu:");
            showingMovies.forEach(movie => {
                console.log(`
                        ID: ${movie.id},
                        Tiêu đề: ${movie.title},
                        Thể loại: ${movie.genre},
                        Giá vé: ${movie.ticketPrice}`);
            });
        }
    }
    listAudienceBookings(audienceId) {
        const bookings = this.bookings.filter(booking => booking.audience.id === audienceId);
        if (bookings.length === 0) {
            console.log("Không có đặt vé nào cho khán giả này.");
        }
        else {
            console.log(`Danh sách đặt vé của khán giả ID ${audienceId}:`);
            bookings.forEach(booking => {
                console.log(booking.getDetails());
            });
        }
    }
    calculateTotalRevenue() {
        return this.bookings.reduce((total, booking) => total + booking.totalPrice, 0);
    }
    findMovieById(movies, id) {
        return movies.find(movie => movie.id === id) || null;
    }
    findAudienceById(audiences, id) {
        return audiences.find(audience => audience.id === id) || null;
    }
}
let choice;
const cinema = new Cinema();
do {
    choice = prompt(`
    1. Thêm khán giả mới
    2. Thêm phim mới (ActionMovie, ComedyMovie, AnimationMovie)
    3. Đặt vé
    4. Ngừng chiếu phim
    5. Hiển thị phim đang chiếu
    6. Xem đặt vé của khán giả
    7. Tính tổng doanh thu
    8. Đếm số lượng phim theo thể loại
    9. Tìm kiếm thông tin theo ID
    10. Hiển thị ưu đãi phim
    11. Thoát
    `);
    switch (choice) {
        case '1': {
            const name = prompt("Tên khán giả:");
            const email = prompt("Email:");
            const phone = prompt("Số điện thoại:");
            if (name && email && phone) {
                const audience = cinema.addAudience(name, email, phone);
                console.log("Thêm thành công: ");
                console.log(audience.getDetails());
            }
            break;
        }
        case '2': {
            const title = prompt("Nhập tiêu đề phim:");
            const genre = prompt("Nhập thể loại phim (Action, Comedy, Animation):");
            const ticketPrice = parseFloat(prompt("Nhập giá vé:"));
            let movie;
            if (genre.toLowerCase() === "action") {
                movie = new ActionMovie(title, ticketPrice);
            }
            else if (genre.toLowerCase() === "comedy") {
                movie = new ComedyMovie(title, ticketPrice);
            }
            else if (genre.toLowerCase() === "animation") {
                movie = new AnimationMovie(title, ticketPrice);
            }
            else {
                console.log("Thể loại không hợp lệ.");
                break;
            }
            movie.startShow();
            cinema.addMovie(movie);
            console.log(`
                    Phim đã được thêm thành công:
                    ID: ${movie.id}
                    Tiêu đề: ${movie.title}
                    Thể loại: ${movie.genre}
                    Giá vé: ${movie.ticketPrice}
                    Trạng thái: ĐANG CHIẾU
                `);
            break;
        }
        case '3': {
            const audienceId = parseInt(prompt("ID khán giả:") || "");
            const movieId = parseInt(prompt("ID phim:") || "");
            const quantity = parseInt(prompt("Số lượng vé:") || "");
            const booking = cinema.bookTickets(audienceId, movieId, quantity);
            if (booking) {
                console.log("Đặt vé thành công:");
                console.log(booking.getDetails());
            }
            break;
        }
        case '4': {
            const id = parseInt(prompt("ID phim cần ngừng chiếu:") || "");
            cinema.cancelMovie(id);
            break;
        }
        case '5': {
            cinema.listShowingMovies();
            break;
        }
        case '6': {
            const id = parseInt(prompt("ID khán giả:") || "");
            cinema.listAudienceBookings(id);
            break;
        }
        case '7': {
            const total = cinema.calculateTotalRevenue();
            console.log(`Tổng doanh thu: ${total}`);
            break;
        }
        case '8': {
            break;
        }
        case '9': {
            break;
        }
        case '10': {
            break;
        }
        case '11':
            console.log("Thoát chương trình.");
            break;
        default:
            console.log("Lựa chọn không hợp lệ. Vui lòng thử lại.");
    }
} while (choice !== '11');
