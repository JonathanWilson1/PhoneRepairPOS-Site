import { type Metadata } from 'next'

import { LocalizedLanding } from '@/components/LocalizedLanding'
import { hreflangAlternates } from '@/components/landingAlternates'

export const metadata: Metadata = {
  title: 'Ứng dụng POS cho tiệm sửa điện thoại',
  description:
    'Ứng dụng POS cho tiệm sửa điện thoại, không cần gọi tư vấn bán hàng, không cần đăng ký tài khoản. Phiếu sửa chữa, báo khách qua SMS và WhatsApp, ghi nhận thanh toán và biên nhận trên iPhone và iPad. Dùng được khi không có mạng, có tiếng Việt.',
  alternates: hreflangAlternates('/vi'),
  openGraph: { locale: 'vi_VN' },
}

export default function Page() {
  return (
    <LocalizedLanding
      strings={{
        lang: 'vi',
        heroTitle: 'Bạn sửa điện thoại. Chúng tôi đã sửa phần mềm POS.',
        heroSubtitle:
          'Bỏ qua nhân viên bán hàng. Nói chuyện thẳng với nhà phát triển. Phần mềm POS cho tiệm sửa điện thoại, chỉ cần tải về là dùng.',
        cta: 'Tải về trên App Store',
        fixedHeading: 'Chúng tôi đã sửa gì',
        fixedBody: [
          'Phần lớn phần mềm cho tiệm sửa chữa đặt một buổi demo và một màn chào hàng giữa bạn và sản phẩm, rồi đưa cho bạn nhiều hơn hẳn những gì một quầy sửa chữa cần. PhoneRepairPOS làm ngược lại: tải về và nhận ngay máy sửa đầu tiên.',
          'Chúng tôi là một nhóm nhỏ các nhà phát triển rất nhiều kinh nghiệm, đã làm phần mềm bán hàng nhiều năm trước khi bắt đầu PhoneRepairPOS. Chúng tôi coi trọng góp ý: tin nhắn của bạn đến thẳng những người viết mã và định hướng những gì chúng tôi làm tiếp theo. Đừng chỉ tin lời chúng tôi, hãy đọc các đánh giá.',
        ],
        reviews: [
          {
            body: 'Tôi dùng nó mỗi ngày để theo dõi việc sửa điện thoại và đây là ứng dụng tốt nhất cho việc đó! (Lại còn miễn phí!)',
            by: 'Charlie bur',
            where: 'Hoa Kỳ',
          },
          {
            body: 'Ứng dụng này thực sự giúp việc kinh doanh sửa điện thoại của tôi gọn gàng hơn. Nhà phát triển cũng rất nhiệt tình và trả lời thắc mắc nhanh.',
            by: 'Bobby567892937',
            where: 'Vương quốc Anh',
          },
          {
            body: 'Dễ hiểu, dễ làm quen mà không cần kiến thức chuyên môn',
            by: 'Mirza Siddiq Baig',
            where: 'Malta',
          },
        ],
        reviewsSource: [
          'Đánh giá thật từ ',
          'App Store',
          ', dịch từ tiếng Anh.',
        ],
        faqHeading: 'Giá và câu hỏi',
        faq: [
          {
            q: 'Giá bao nhiêu?',
            a: 'PhoneRepairPOS tải miễn phí từ App Store. Bạn không cần tài khoản hay thẻ để bắt đầu.',
          },
          {
            q: 'Tôi cần gì để dùng?',
            a: 'Một chiếc iPhone hoặc iPad chạy iOS 17 trở lên. Một ứng dụng chạy trên cả hai. Không có phiên bản Android, Windows hay web.',
          },
          {
            q: 'Có dùng được khi không có internet không?',
            a: 'Có. Phiếu sửa, thanh toán và biên nhận hoạt động ngoại tuyến và được lưu trên thiết bị của bạn. Để dùng nhiều thiết bị, hãy đăng nhập bằng Apple và thêm các thiết bị khác bằng cách quét mã QR; đồng bộ cần có kết nối.',
          },
          {
            q: 'Dùng được với máy in nào?',
            a: 'Máy in hóa đơn nhiệt Bluetooth dùng ESC/POS, khổ giấy 57/58 mm hoặc 80 mm, và mọi máy in AirPrint cho trang khổ lớn. Biên nhận cũng có thể chia sẻ dưới dạng PDF. Máy in hóa đơn chỉ có cổng USB hoặc kết nối mạng thì không kết nối được.',
          },
          {
            q: 'Có nhận thanh toán thẻ không?',
            a: 'Ứng dụng ghi nhận thanh toán chứ không xử lý thanh toán. Hãy quẹt thẻ trên máy POS của bạn, rồi ghi Tiền mặt, Thẻ, Chuyển khoản hoặc Khác vào phiếu, kể cả thanh toán một phần.',
          },
          {
            q: 'Có những báo cáo nào?',
            a: 'Doanh thu theo ngày, tuần, tháng và năm, báo cáo cuối ngày in được và tệp CSV doanh thu của bạn.',
          },
          {
            q: 'Ứng dụng không làm được gì?',
            a: 'Ứng dụng không theo dõi tồn kho linh kiện, không tính thuế từ thuế suất và không tự động gửi tin nhắn. Tin báo cho khách mở ra đã soạn sẵn trong Tin nhắn, WhatsApp hoặc Mail, và bạn bấm gửi.',
          },
          {
            q: 'Làm sao để được hỗ trợ?',
            a: 'Hãy gửi email cho chúng tôi. Tin nhắn của bạn đến thẳng các nhà phát triển:',
            email: true,
          },
        ],
        starsLabel: '5 trên 5 sao',
        languagesLabel: 'Ngôn ngữ',
        inEnglish: 'In English',
      }}
    />
  )
}
