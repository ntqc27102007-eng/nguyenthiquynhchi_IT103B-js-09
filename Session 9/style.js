let names = ["iPhone 15", "Samsung S23", "Oppo Reno", "Xiaomi 13", "Nokia C20"];
let prices = [1200, 900, 450, 600, 80];
let stocks = [10, 5, 0, 8, 15];

let choice;

do {
    choice = +prompt(`
 -------HỆ THỐNG QUẢNG LÝ KHO HÀNG------
        1.Lọc sản phẩm cao cấp (>500)
        2.Kiểm định trạng thái dữ liệu (Hết hàng/Giá sàn)
        3.Phân tích giá trị vốn hóa (Tổng tài sản)
        4.Triển khai chiến dịch chiết khấu (Giảm 10%)
        5.Truy vấn sản phẩm theo từ khóa
        6.Báo cáo tình trạng tồn kho
        7.Thoát chương trình 
        Vui lòng nhập lựa chọn của bạn từ(1-7)
`);

    switch (choice) {
        case 1:
            let premium = names.filter((_, index) => prices[index] > 500);
            alert("Sản phẩm cao cấp:\n" + premium.join("\n"));
            break;
        case 2:
            let hasOutOfStock = stocks.some(stock => stock === 0);
            let allAbove100 = prices.every(price => price > 100);

            alert(
                "Có sản phẩm hết hàng: " + hasOutOfStock + "\nTất cả giá > 100: " + allAbove100
            );
            break;
        case 3:
            let totalCapital = prices.reduce((sum, price, index) => {
                return sum + price * stocks[index];
            }, 0);
            alert("Tổng giá trị tài sản trong kho: " + totalCapital);
            break;
        case 4:
            prices = prices.map(price => price * 0.9);
            alert("Đã giảm giá 10% cho toàn bộ sản phẩm");
            break;
        case 5:
            let keyword = prompt("Nhập từ khóa tìm kiếm:");

            let result = names.map((name, index) => ({
                name,price: prices[index],stock: stocks[index]
            })).filter(product => product.name.toLowerCase().includes(keyword.toLowerCase()));

            if (result.length > 0) {
                let message = "Kết quả tìm kiếm:\n";

                result.forEach(p => {
                    message += `${p.name} - ${p.price} - ${p.stock}\n`;
                });
                alert(message);
            } else {
                alert("Không tìm thấy sản phẩm");
            }
            break;
        case 6:
            let statusList = stocks.map(stock => stock > 0 ? "Còn hàng" : "Hết hàng");
            let report = "=== Báo Cáo Tồn Kho ===\n";
            names.forEach((name, index) => { report += `${name} - ${statusList[index]}\n`; });
            alert(report);
            break;

        case 7:
            alert("Hẹn gặp lại!");
            break;

        default:
            alert("Lựa chọn không hợp lệ!");
    }

} while (choice !== 7);