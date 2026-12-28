  /*
    CẤU HÌNH SỰ KIỆN VÀ FIREBASE
    1) Sửa ngày theo dạng YYYY-MM-DDTHH:MM:SS+07:00
    2) Sửa địa điểm và địa chỉ bản đồ.
    3) Firebase: tạo project tại https://console.firebase.google.com/
       bật Firestore Database, tạo ứng dụng Web và dán firebaseConfig bên dưới.
    Không đưa thông tin bí mật hoặc dữ liệu riêng tư vào file này.
  */
  window.SITE_CONFIG = {
    eventDate: "2027-01-02T09:30:00+07:00",
    eventDateText: "09:30 · 02/01/2027",
    eventPlace: "Địa điểm chụp kỷ yếu",
    mapQuery: "Trường THPT chuyên Nguyễn Trãi, Hải Dương, Việt Nam",
    organizer: "Tập thể lớp 12 Tin",
    firebaseConfig: null
    /*
    Ví dụ cấu hình Firebase (thay bằng thông tin project của bạn):
    firebaseConfig: {
      apiKey: "YOUR_API_KEY",
      authDomain: "YOUR_PROJECT.firebaseapp.com",
      projectId: "YOUR_PROJECT_ID",
      storageBucket: "YOUR_PROJECT.appspot.com",
      messagingSenderId: "YOUR_SENDER_ID",
      appId: "YOUR_APP_ID"
    }
    */
  };

  /*
    DANH SÁCH KHÁCH MỜI
    Khóa là tên không dấu, viết thường.
    Thêm người mới bằng cách sao chép một khối guest.
    Ảnh phải được upload đúng đường dẫn trong image/gallery.
  */
  window.GUESTS = {
    "nguyen hai an": {
      name: "Nguyễn Hải An",
      className: "Lớp 12 Toán 1 · Trường THPT chuyên Nguyễn Trãi",
      subtitle: "Buổi chụp ảnh kỷ yếu",
      image: "images/anhtoi1.jpg",
      gallery: [
        {src:"images/anhkhiem1", caption:"Một ngày đáng nhớ"},
        {src:"images/anhlop1.jpg", caption:"Những người bạn"},
        {src:"images/anhlop2.jpg", caption:"Thanh xuân của chúng ta"}
      ],
      message: "Hãy cùng nhau lưu giữ những khoảnh khắc đẹp nhất của tuổi học trò qua những bức ảnh kỷ yếu thật đáng nhớ nhé.Mong rằng bạn sẽ có mặt để thanh xuân của chúng ta thêm trọn vẹn!",
      personalNote: "Thời gian trôi qua thật nhanh, mới ngày nào chúng ta còn bỡ ngỡ bước vào lớp học, vậy mà giờ đây đã đến lúc lưu giữ những kỷ niệm cuối cùng của tuổi học trò. Mình muốn mời bạn cùng tham gia buổi chụp ảnh kỷ yếu, để sau này khi nhìn lại, chúng ta vẫn có thể mỉm cười vì đã từng có một thanh xuân tuyệt đẹp bên nhau.",
      signature: "Thân gửi, Phạm Nhật Minh"
    },
    "nguyen phuc khiem": {
      name: "Nguyễn Phúc Khiêm",
      className: "Lớp 12 Hóa · Trường THPT chuyên Nguyễn Trãi",
      subtitle: "Buổi chụp ảnh kỷ yếu",
      image: "images/anhtoi2.jpg",
      gallery: [
        {src:"images/anhkhiem2.jpg", caption:"Một ngày đáng nhớ"},
        {src:"images/anhkhiem1.jpg", caption:"Những người bạn"},
        {src:"images/anhlop1.jpg", caption:"Thanh xuân của chúng ta"}
      ],
      message: "Hãy cùng nhau lưu giữ những khoảnh khắc đẹp nhất của tuổi học trò qua những bức ảnh kỷ yếu thật đáng nhớ nhé.Mong rằng bạn sẽ có mặt để thanh xuân của chúng ta thêm trọn vẹn!",
      personalNote: "Gửi bạn, người đã góp một mảnh ghép vào thanh xuân của chúng ta! Có thể sau này mỗi người sẽ đi một con đường riêng, nhưng mình hy vọng chúng ta sẽ có chung một album để mỗi khi mở ra đều nhớ về những ngày tháng tuyệt vời này. Hẹn gặp bạn trong buổi chụp kỷ yếu nhé!",
      signature: "Thân gửi, Phạm Nhật Minh"
    },
    "nguyen huu viet cuong": {
      name: "Nguyễn Hữu Việt Cường",
      className: "Lớp 12 Toán 2 · Trường THPT chuyên Nguyễn Trãi",
      subtitle: "Buổi chụp ảnh kỷ yếu",
      image: "images/anhtoi1.jpg",
      gallery: [
        {src:"images/anhcuong1.jpg", caption:"Một ngày đáng nhớ"},
        {src:"images/anhkhiem1.jpg", caption:"Những người bạn"},
        {src:"images/anhlop2.jpg", caption:"Thanh xuân của chúng ta"}
      ],
      message: "Hãy cùng nhau lưu giữ những khoảnh khắc đẹp nhất của tuổi học trò qua những bức ảnh kỷ yếu thật đáng nhớ nhé.Mong rằng bạn sẽ có mặt để thanh xuân của chúng ta thêm trọn vẹn!",
      personalNote: "Thời gian trôi qua thật nhanh, mới ngày nào chúng ta còn bỡ ngỡ bước vào lớp học, vậy mà giờ đây đã đến lúc lưu giữ những kỷ niệm cuối cùng của tuổi học trò. Mình muốn mời bạn cùng tham gia buổi chụp ảnh kỷ yếu, để sau này khi nhìn lại, chúng ta vẫn có thể mỉm cười vì đã từng có một thanh xuân tuyệt đẹp bên nhau.",
      signature: "Thân gửi, Phạm Nhật Minh"
    },
    "bui the dong": {
      name: "Bùi Thế Đông",
      className: "Lớp 12 Toán 2 · Trường THPT chuyên Nguyễn Trãi",
      subtitle: "Buổi chụp ảnh kỷ yếu",
      image: "images/anhtoi3.jpg",
      gallery: [
        {src:"images/anhcuong1.jpg", caption:"Một ngày đáng nhớ"},
        {src:"images/anhkhiem1.jpg", caption:"Những người bạn"},
        {src:"images/anhlop2.jpg", caption:"Thanh xuân của chúng ta"}
      ],
      message: "Hãy cùng nhau lưu giữ những khoảnh khắc đẹp nhất của tuổi học trò qua những bức ảnh kỷ yếu thật đáng nhớ nhé.Mong rằng bạn sẽ có mặt để thanh xuân của chúng ta thêm trọn vẹn!",
      personalNote: "Thời gian trôi qua thật nhanh, mới ngày nào chúng ta còn bỡ ngỡ bước vào lớp học, vậy mà giờ đây đã đến lúc lưu giữ những kỷ niệm cuối cùng của tuổi học trò. Mình muốn mời bạn cùng tham gia buổi chụp ảnh kỷ yếu, để sau này khi nhìn lại, chúng ta vẫn có thể mỉm cười vì đã từng có một thanh xuân tuyệt đẹp bên nhau.",
      signature: "Thân gửi, Phạm Nhật Minh"
    },
    "tran thao minh": {
      name: "Lê Văn Chi",
      className: "Lớp 11 Anh · Trường THPT chuyên Nguyễn Trãi",
      subtitle: "Buổi chụp ảnh kỷ yếu",
      image: "anhtoi4.jpg",
      gallery: [
        {src:"images/anhtm1.jpg", caption:"Một ngày đáng nhớ"},
        {src:"images/anhlop1.jpg", caption:"Những người bạn"},
        {src:"images/anhlop2.jpg", caption:"Thanh xuân"}
      ],
      message: "Hãy cùng nhau lưu giữ những khoảnh khắc đẹp nhất của tuổi học trò qua những bức ảnh kỷ yếu thật đáng nhớ nhé.Mong rằng bạn sẽ có mặt để thanh xuân của chúng ta thêm trọn vẹn!",
      personalNote: "Thời gian trôi qua thật nhanh. Mới ngày nào còn nhảy cùng nhau giờ đã hết lớp 12. Anh muốn mời em đến để lưu giữ những kỉ niệm cuối cùng của năm tháng còn là học sinh.",
      signature: "Thân gửi, Phạm Nhật Minh"
    },
    "pham lan huong": {
      name: "Phạm Lan Hương",
      subtitle: "Buổi chụp ảnh kỷ yếu",
      image: "anhhuong1.jpg",
      gallery: [
        {src:"images/anhhuong2.jpg", caption:"Một ngày sinh nhật của 10 năm trước"},
        {src:"images/anhlop1.jpg", caption:"Những người bạn"},
        {src:"images/anhhuong3.jpg", caption:"Thanh xuân của chúng ta"}
      ],
      message: "Bin muốn mời Hương tham gia buổi chụp ảnh kỷ yếu, hãy cùng lưu giữ những khoảnh khắc đẹp của tuổi học trò. Mong hương sẽ có mặt để ngày đặc biệt này thêm nhiều niềm vui và kỷ niệm nhé!",
      personalNote: "Thời gian rồi sẽ đưa mỗi người đến một hành trình khác nhau. Nhưng những khoảnh khắc bên gia đình và người thân sẽ luôn là điều đáng trân trọng. Hẹn em trong ngày lưu giữ thanh xuân của anh nhé!",
      signature: "Thân gửi, Phạm Nhật Minh"
    },
    "nguyen manh hung": {
      name: "Nguyễn Mạnh Hùng",
      subtitle: "Buổi chụp ảnh kỷ yếu",
      image: "images/anhtoi2.jpg",
      gallery: [
        {src:"images/anhhung1.jpg", caption:"Một ngày đáng nhớ"},
        {src:"images/anhlop1", caption:"Những người bạn"},
        {src:"images/anhlop2", caption:"Thanh xuân của chúng ta"}
      ],
      message: "Thanh xuân của anh sẽ vui hơn nếu có em góp mặt. Đến chụp ảnh kỷ yếu cùng nhé!",
      personalNote: "Thời gian rồi sẽ đưa mỗi người đến một hành trình khác nhau. Nhưng những khoảnh khắc bên gia đình và người thân sẽ luôn là điều đáng trân trọng. Hẹn em trong ngày lưu giữ thanh xuân của anh nhé!",
      signature: "Thân gửi, Phạm Nhật Minh"
    },
    "pham thanh dat": {
      name: "Nguyễn Hải An",
      className: "Lớp 12 Pháp · Trường THPT chuyên Nguyễn Trãi",
      subtitle: "Buổi chụp ảnh kỷ yếu",
      image: "images/anhtoi1.jpg",
      gallery: [
        {src:"images/anhdat1.jpg", caption:"Một ngày đáng nhớ"},
        {src:"images/anhcuong1.jpg", caption:"Những người bạn"},
        {src:"images/anhlop1.jpg", caption:"Thanh xuân của chúng ta"}
      ],
      message: "Hãy cùng nhau lưu giữ những khoảnh khắc đẹp nhất của tuổi học trò qua những bức ảnh kỷ yếu thật đáng nhớ nhé.Mong rằng bạn sẽ có mặt để thanh xuân của chúng ta thêm trọn vẹn!",
      personalNote: "Thời gian trôi qua thật nhanh, mới ngày nào chúng ta còn bỡ ngỡ bước vào lớp học, vậy mà giờ đây đã đến lúc lưu giữ những kỷ niệm cuối cùng của tuổi học trò. Mình muốn mời bạn cùng tham gia buổi chụp ảnh kỷ yếu, để sau này khi nhìn lại, chúng ta vẫn có thể mỉm cười vì đã từng có một thanh xuân tuyệt đẹp bên nhau.",
      signature: "Thân gửi, Phạm Nhật Minh"
    },
    "nguyen van tung lam": {
      name: "Nguyễn Văn Tùng Lâm",
      className: "Lớp 12 Toán 2 · Trường THPT chuyên Nguyễn Trãi",
      subtitle: "Buổi chụp ảnh kỷ yếu",
      image: "images/anhtoi4.jpg",
      gallery: [
        {src:"images/anhkhiem2.jpg", caption:"Một ngày đáng nhớ"},
        {src:"images/anhcuong1.jpg", caption:"Những người bạn"},
        {src:"images/anhlop4.jpg", caption:"Thanh xuân của chúng ta"}
      ],
      message: "Hãy cùng nhau lưu giữ những khoảnh khắc đẹp nhất của tuổi học trò qua những bức ảnh kỷ yếu thật đáng nhớ nhé.Mong rằng bạn sẽ có mặt để thanh xuân của chúng ta thêm trọn vẹn!",
      personalNote: "Thời gian trôi qua thật nhanh, mới ngày nào chúng ta còn bỡ ngỡ bước vào lớp học, vậy mà giờ đây đã đến lúc lưu giữ những kỷ niệm cuối cùng của tuổi học trò. Mình muốn mời bạn cùng tham gia buổi chụp ảnh kỷ yếu, để sau này khi nhìn lại, chúng ta vẫn có thể mỉm cười vì đã từng có một thanh xuân tuyệt đẹp bên nhau.",
      signature: "Thân gửi, Phạm Nhật Minh"
    },
    "tran duc cuong": {
      name: "Trần Đức Cường",
      className: "Lớp 12 Lý · Trường THPT chuyên Nguyễn Trãi",
      subtitle: "Buổi chụp ảnh kỷ yếu",
      image: "images/anhtoi1.jpg",
      gallery: [
        {src:"images/anhkhiem2.jpg", caption:"Một ngày đáng nhớ"},
        {src:"images/anhlop3.jpg", caption:"Những người bạn"},
        {src:"images/anhlop1.jpg", caption:"Thanh xuân của chúng ta"}
      ],
      message: "Hãy cùng nhau lưu giữ những khoảnh khắc đẹp nhất của tuổi học trò qua những bức ảnh kỷ yếu thật đáng nhớ nhé.Mong rằng bạn sẽ có mặt để thanh xuân của chúng ta thêm trọn vẹn!",
      personalNote: "Gửi bạn, người đã góp một mảnh ghép vào thanh xuân của chúng ta! Có thể sau này mỗi người sẽ đi một con đường riêng, nhưng mình hy vọng chúng ta sẽ có chung một album để mỗi khi mở ra đều nhớ về những ngày tháng tuyệt vời này. Hẹn gặp bạn trong buổi chụp kỷ yếu nhé!",
      signature: "Thân gửi, Phạm Nhật Minh"
    },
    "dang vu ha phuong": {
      name: "Đặng Vũ Hà Phương",
      className: "Lớp 12 Sử · Trường THPT chuyên Nguyễn Trãi",
      subtitle: "Buổi chụp ảnh kỷ yếu",
      image: "images/anhtoi1.jpg",
      gallery: [
        {src:"images/anhkhiem2.jpg", caption:"Một ngày đáng nhớ"},
        {src:"images/anhlop1.jpg", caption:"Những người bạn"},
        {src:"images/anhlop2.jpg", caption:"Thanh xuân của chúng ta"}
      ],
      message: "Hãy cùng nhau lưu giữ những khoảnh khắc đẹp nhất của tuổi học trò qua những bức ảnh kỷ yếu thật đáng nhớ nhé. Mong rằng cậu sẽ có mặt để thanh xuân của chúng ta thêm trọn vẹn!",
      personalNote: "Gửi Hà Phương!,\nCó lẽ tớ và cậu đều biết rằng những năm tháng học trò sẽ không kéo dài mãi mãi. Rồi mỗi người sẽ có những hành trình riêng, những ước mơ riêng.\nNhưng trước khi tạm biệt cậu, tớ mời cậu tham gia kỉ yếu để lưu giữ lại một phần kí ức về những năm tháng ấy. Tớ muốn cất hình ảnh cậu ở lại trong tim trước khi xa nhau sau 3 năm cấp 3. Cảm ơn cậu đã là một phần thanh xuân của tớ, tuy thời gian không quá dài cảm ơn cậu đã cho tớ cảm giác thực sự yêu và được yêu lần đầu tiên.\nTớ hy vọng cậu sẽ có mặt, bởi vì một bức ảnh đẹp không chỉ cần khung cảnh đẹp, mà còn cần sự hiện diện của những người đặc biệt.\n Gửi cậu, người đã từng rất yêu cậu!",
      signature: "Thân gửi, Phạm Nhật Minh"
    },
  };
