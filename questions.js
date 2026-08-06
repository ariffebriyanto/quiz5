const quizQuestions = [
  // --- 20 MULTIPLE CHOICE QUESTIONS ---
  {
    id: 1,
    type: "mcq",
    category: "Perbankan & EF Core",
    question: "Dalam transaksi transfer antar rekening perbankan, prinsip ACID manakah yang menjamin bahwa jika pengisian saldo tujuan gagal, maka pemotongan saldo pengirim juga harus dibatalkan (rollback)?",
    options: [
      "A. Atomicity",
      "B. Consistency",
      "C. Isolation",
      "D. Durability"
    ],
    answer: 0,
    explanation: "<strong>Atomicity (Prinsip All-or-Nothing)</strong> memastikan bahwa seluruh rangkaian langkah dalam satu transaksi bisnis (seperti debet pengirim dan kredit penerima) harus sukses secara utuh. Jika ada satu langkah yang gagal, maka seluruh operasi harus dibatalkan (rollback) ke kondisi awal."
  },
  {
    id: 2,
    type: "mcq",
    category: "EF Core Transaction",
    question: "Method EF Core manakah yang digunakan untuk memulai transaksi eksplisit yang mengembalikan object IDbContextTransaction?",
    options: [
      "A. dbContext.Database.CreateTransaction()",
      "B. dbContext.Database.BeginTransaction()",
      "C. dbContext.StartTransaction()",
      "D. dbContext.Transactions.Begin()"
    ],
    answer: 1,
    explanation: "Dalam EF Core, transaksi eksplisit dimulai dengan memanggil <code>dbContext.Database.BeginTransaction()</code> atau versi async <code>BeginTransactionAsync()</code> yang mengembalikan instance <code>IDbContextTransaction</code>."
  },
  {
    id: 3,
    type: "mcq",
    category: "EF Core Performance",
    question: "Method query EF Core manakah yang disarankan untuk query *read-only* (seperti laporan saldo nasabah) guna meningkatkan performa karena mengabaikan tracking ChangeTracker?",
    options: [
      "A. .AsDisableTracking()",
      "B. .AsNoTracking()",
      "C. .WithoutTracking()",
      "D. .IgnoreTracker()"
    ],
    answer: 1,
    explanation: "<code>.AsNoTracking()</code> memberitahu EF Core agar tidak mencatat entity hasil query ke dalam <code>ChangeTracker</code>. Ini menghemat memori dan meningkatkan kecepatan eksekusi untuk skenario read-only."
  },
  {
    id: 4,
    type: "mcq",
    category: "Sistem Informasi Perbankan",
    question: "Sistem pencatatan akuntansi perbankan yang mewajibkan setiap transaksi dicatat pada dua sisi berlawanan (Debet dan Kredit) dengan jumlah yang seimbang disebut...",
    options: [
      "A. Single-Entry Bookkeeping",
      "B. Double-Entry Bookkeeping",
      "C. Ledger Reconciliation",
      "D. General Ledger Audit"
    ],
    answer: 1,
    explanation: "<strong>Double-Entry Bookkeeping (Pembukuan Berpasangan)</strong> adalah standar perbankan di mana setiap transaksi keuangan mempengaruhi minimal dua akun (Debet dan Kredit) dengan nilai total yang seimbang untuk menjaga integritas neraca keuangan."
  },
  {
    id: 5,
    type: "mcq",
    category: "EF Core Concurrency",
    question: "Ketika dua teller bank secara bersamaan mencoba memperbarui saldo rekening nasabah yang sama, EF Core dapat mendeteksi konflik ini jika kita menerapkan strategi...",
    options: [
      "A. Pessimistic Locking",
      "B. Optimistic Concurrency Control (dengan Token/RowVersion)",
      "C. Automatic Re-try Pattern",
      "D. Cascade Updates"
    ],
    answer: 1,
    explanation: "EF Core mendukung <strong>Optimistic Concurrency Control</strong> secara native dengan menggunakan atribut <code>[Timestamp]</code> atau <code>[ConcurrencyCheck]</code> (biasanya tipe <code>byte[] RowVersion</code>). Jika data berubah di DB sebelum SaveChanges, EF Core akan melempar <code>DbUpdateConcurrencyException</code>."
  },
  {
    id: 6,
    type: "mcq",
    category: "EF Core Transaction",
    question: "Tingkat isolasi transaksi (Isolation Level) manakah di database yang paling ketat dan mencegah Dirty Read, Non-Repeatable Read, serta Phantom Read pada transaksi finansial tinggi?",
    options: [
      "A. Read Uncommitted",
      "B. Read Committed",
      "C. Repeatable Read",
      "D. Serializable"
    ],
    answer: 3,
    explanation: "<code>IsolationLevel.Serializable</code> adalah tingkat isolasi tertinggi yang mengunci data sedemikian rupa sehingga transaksi dieksekusi secara sekuensial mutlak, mencegah Dirty Read, Non-Repeatable Read, dan Phantom Read."
  },
  {
    id: 7,
    type: "mcq",
    category: "Sistem Informasi Perbankan",
    question: "Komponen utama dalam arsitektur sistem informasi perbankan yang berfungsi mengelola data nasabah, pembukaan rekening, kalkulasi bunga, dan pencatatan ledger utama adalah...",
    options: [
      "A. Payment Gateway",
      "B. Core Banking System (CBS)",
      "C. Switch Transfer Routing",
      "D. Fraud Detection System (FDS)"
    ],
    answer: 1,
    explanation: "<strong>Core Banking System (CBS)</strong> adalah sistem pusat (back-end core) perbankan yang mengelola akun nasabah, kalkulasi bunga/biaya, deposito, kredit, dan seluruh pencatatan ledger pusat."
  },
  {
    id: 8,
    type: "mcq",
    category: "EF Core Entity State",
    question: "Apa status EntityState di EF Core untuk entity baru yang dipanggil dengan <code>dbContext.Accounts.Add(newAccount)</code> sebelum <code>SaveChanges()</code> dipanggil?",
    options: [
      "A. Detached",
      "B. Unchanged",
      "C. Added",
      "D. Modified"
    ],
    answer: 2,
    explanation: "Saat objek ditambahkan menggunakan <code>Add()</code>, statusnya di dalam <code>ChangeTracker</code> menjadi <code>EntityState.Added</code>. EF Core akan membuat perintah SQL <code>INSERT</code> saat <code>SaveChanges()</code> dipanggil."
  },
  {
    id: 9,
    type: "mcq",
    category: "Perbankan & Security",
    question: "Dalam audit log perbankan, prinsip penting bahwa catatan transaksi (audit trail) tidak boleh diubah atau dihapus setelah ditulis dinamakan...",
    options: [
      "A. Immutability",
      "B. Confidentiality",
      "C. Scalability",
      "D. Encapsulation"
    ],
    answer: 0,
    explanation: "<strong>Immutability (Sifat Tidak Dapat Diubah)</strong> menjamin bahwa sekali sebuah transaksi/log dimasukkan ke dalam ledger atau audit trail, catatan tersebut tidak boleh di-edit atau di-delete, hanya bisa dikoreksi melalui transaksi penyesuaian (reversal/storno)."
  },
  {
    id: 10,
    type: "mcq",
    category: "EF Core Loading Strategy",
    question: "Teknik pemuatan relasi data pada EF Core yang secara eksplisit memuat entity terkait menggunakan method <code>.Include()</code> dan <code>.ThenInclude()</code> disebut...",
    options: [
      "A. Lazy Loading",
      "B. Eager Loading",
      "C. Explicit Loading",
      "D. Deferred Loading"
    ],
    answer: 1,
    explanation: "<strong>Eager Loading</strong> memuat data utama beserta relasinya dalam satu query database sekaligus menggunakan ekstensi <code>.Include()</code> dan <code>.ThenInclude()</code>."
  },
  {
    id: 11,
    type: "mcq",
    category: "Sistem Informasi Perbankan",
    question: "Sistem pembayaran elektronik nilai besar (high-value settlement) yang diselenggarakan oleh bank sentral secara real-time per transaksi individual adalah...",
    options: [
      "A. SKNBI (Sistem Kliring Nasional Bank Indonesia)",
      "B. RTGS (Real-Time Gross Settlement)",
      "C. Clearing House Automatic Transfer",
      "D. Direct Debit Batch Processor"
    ],
    answer: 1,
    explanation: "<strong>RTGS (Real-Time Gross Settlement)</strong> adalah sistem penyelesaian transaksi dana antarbank yang dilakukan secara real-time dan bersifat gross (per transaksi individual tanpa neting)."
  },
  {
    id: 12,
    type: "mcq",
    category: "EF Core Raw SQL",
    question: "Method EF Core manakah yang digunakan untuk menjalankan perintah SQL mentah yang mengembalikan queryable entitas (LINQ chainable)?",
    options: [
      "A. dbContext.Database.ExecuteSqlRaw()",
      "B. dbContext.Entities.FromSqlRaw()",
      "C. dbContext.Database.QueryRaw()",
      "D. dbContext.Entities.SelectSql()"
    ],
    answer: 1,
    explanation: "<code>FromSqlRaw()</code> atau <code>FromSqlInterpolated()</code> digunakan pada <code>DbSet<T></code> untuk menjalankan query SQL SELECT kustom yang hasilnya di-map kembali ke entitas LINQ."
  },
  {
    id: 13,
    type: "mcq",
    category: "EF Core Architecture",
    question: "Pattern arsitektur manakah yang sering dikombinasikan dengan EF Core pada aplikasi banking untuk memisahkan perintah operasi penulisan data (Write/Command) dan pembacaan data (Read/Query)?",
    options: [
      "A. Repository Pattern Only",
      "B. CQRS (Command Query Responsibility Segregation)",
      "C. Active Record Pattern",
      "D. Singleton Pattern"
    ],
    answer: 1,
    explanation: "<strong>CQRS (Command Query Responsibility Segregation)</strong> memisahkan model read dan write. Pada EF Core, command menggunakan DbContext penuh dengan transaksi, sedangkan query menggunakan DTO/AsNoTracking untuk efisiensi tinggi."
  },
  {
    id: 14,
    type: "mcq",
    category: "Perbankan & EF Core",
    question: "Jika terjadi kegagalan jaringan saat pendaftaran transaksi bank, exception EF Core manakah yang dilempar saat terjadi konflik Optimistic Concurrency?",
    options: [
      "A. InvalidOperationException",
      "B. DbUpdateConcurrencyException",
      "C. SqlExceptionNull",
      "D. EntityCommandExecutionException"
    ],
    answer: 1,
    explanation: "EF Core melempar <code>DbUpdateConcurrencyException</code> ketika nilai concurrency token yang dikirim berbeda dengan nilai di database (menandakan data telah diubah oleh transaksi/user lain)."
  },
  {
    id: 15,
    type: "mcq",
    category: "EF Core Migration",
    question: "Perintah CLI dotnet ef manakah yang digunakan untuk membuat file skrip migrasi database baru berdasarkan perubahan pada Model/DbContext?",
    options: [
      "A. dotnet ef database update",
      "B. dotnet ef migrations add <NamaMigrasi>",
      "C. dotnet ef schema generate",
      "D. dotnet ef model create"
    ],
    answer: 1,
    explanation: "<code>dotnet ef migrations add <NamaMigrasi></code> digunakan untuk menganalisis model EF Core dan membuat file migrasi C# baru."
  },
  {
    id: 16,
    type: "mcq",
    category: "Sistem Informasi Perbankan",
    question: "Layanan perbankan yang memungkinkan sistem pihak ketiga (seperti E-Commerce atau Fintech) terhubung secara aman dengan API Bank dinamakan...",
    options: [
      "A. Open Banking / Open API",
      "B. Closed Ledger System",
      "C. Mainframe Direct Terminal",
      "D. Core Middleware Bridge"
    ],
    answer: 0,
    explanation: "<strong>Open Banking / Open API</strong> memungkinkan integrasi aman antara bank dan mitra eksternal (Fintech/Merchant) menggunakan standar API (misal SNAP di Indonesia)."
  },
  {
    id: 17,
    type: "mcq",
    category: "EF Core LifeCycle",
    question: "Dalam Dependency Injection ASP.NET Core, apakah Service Lifetime yang paling tepat dan standard direkomendasikan untuk <code>DbContext</code> perbankan?",
    options: [
      "A. Transient",
      "B. Scoped",
      "C. Singleton",
      "D. Static"
    ],
    answer: 1,
    explanation: "<code>Scoped</code> adalah lifetime standar untuk DbContext. Objek DbContext akan dibuat sekali per HTTP Request/Scope transaksi dan di-dispose otomatis setelah request selesai."
  },
  {
    id: 18,
    type: "mcq",
    category: "EF Core Data Integrity",
    question: "Fungsi fluent API <code>builder.Property(x => x.Balance).HasPrecision(18, 2);</code> pada konfiguarsi EF Core bertujuan untuk...",
    options: [
      "A. Membatasi karakter string",
      "B. Menentukan presisi desimal angka keuangan agar menghindari pembulatan acak",
      "C. Mengatur auto-increment ID",
      "D. Mengubah kolom menjadi nilai mata uang rupiah otomatis"
    ],
    answer: 1,
    explanation: "<code>HasPrecision(18, 2)</code> mengonfigurasi tipe data desimal database (misal DECIMAL(18,2)) agar akurat dalam menyimpan angka finansial tanpa kelapangan pembulatan floating-point."
  },
  {
    id: 19,
    type: "mcq",
    category: "Sistem Informasi Perbankan",
    question: "Proses penyesuaian (matching) dan verifikasi catatan saldo antara sistem internal bank dengan laporan transaksi eksternal/bank mitra disebut...",
    options: [
      "A. Reconciliation (Rekonsiliasi)",
      "B. Disbursing (Pencairan)",
      "C. Authorizing (Otorisasi)",
      "D. Provisioning (Pencadangan)"
    ],
    answer: 0,
    explanation: "<strong>Reconciliation (Rekonsiliasi)</strong> adalah proses membandingkan dua set data transaksi (misal data transaksi internal vs data mutasi dari penyedia pembayaran) untuk memastikan kesamaan saldo dan menemukan ketidakcocokan."
  },
  {
    id: 20,
    type: "mcq",
    category: "EF Core Resiliency",
    question: "Fitur EF Core yang memungkinkan koneksi database secara otomatis melakukan percobaan ulang (retry) jika terjadi kegagalan koneksi sementara (transient fault) adalah...",
    options: [
      "A. Connection Pooling",
      "B. EnableRetryOnFailure (Execution Strategy)",
      "C. AutoReconnect Middleware",
      "D. CircuitBreaker Pattern"
    ],
    answer: 1,
    explanation: "<code>EnableRetryOnFailure()</code> di dalam opsi <code>UseSqlServer</code> / DbContext mengaktifkan strategi eksekusi tangguh (Execution Strategy) yang otomatis mencoba ulang perintah jika mengalami transient failure."
  },

  // --- 5 ESSAY / MELENGKAPI QUESTIONS ---
  {
    id: 21,
    type: "essay",
    category: "Melengkapi - EF Core",
    question: "Lengkapi potongan kode EF Core untuk menyimpan perubahan entitas transaksi ke dalam database secara asynchronous:<br><br><code class='code-snippet'>await _context.________________Async();</code>",
    keywords: ["SaveChanges", "SaveChangesAsync", "savechangesasync", "savechanges"],
    explanation: "Method yang benar adalah <strong>SaveChangesAsync()</strong>. Method ini digunakan untuk mengeksekusi semua perintah INSERT, UPDATE, DELETE yang ada di ChangeTracker ke database secara asynchronous."
  },
  {
    id: 22,
    type: "essay",
    category: "Melengkapi - Banking Concept",
    question: "Prinsip akuntansi perbankan di mana transaksi keuangan dicatat saat transaksi terjadi, bukan saat kas diterima atau dikeluarkan, disebut basis ________________ (Accrual / Cash).",
    keywords: ["accrual", "akrual"],
    explanation: "Basis yang digunakan adalah <strong>Accrual Basis (Basis Akrual)</strong>. Bank mengakui pendapatan dan beban pada saat transaksi terjadi (misal pengakuan bunga harian) terlepas dari waktu penerimaan kas."
  },
  {
    id: 23,
    type: "essay",
    category: "Melengkapi - EF Core Transaction",
    question: "Untuk membatalkan seluruh perintah dalam objek transaksi <code>transaction</code> di EF Core saat terjadi error, kita memanggil method:<br><br><code class='code-snippet'>await transaction.________________Async();</code>",
    keywords: ["Rollback", "RollbackAsync", "rollbackasync", "rollback"],
    explanation: "Method yang tepat adalah <strong>RollbackAsync()</strong> (atau Rollback()). Method ini membatalkan seluruh perubahan yang dilakukan di dalam konteks transaksi database tersebut."
  },
  {
    id: 24,
    type: "essay",
    category: "Melengkapi - Banking Systems",
    question: "Standard internasional jaringan pesan finansial antar bank di seluruh dunia yang mengamankan pengiriman berita transfer adalah ________________ (Singkatan 5 huruf, berawalan S).",
    keywords: ["SWIFT", "swift"],
    explanation: "Singkatan yang dimaksud adalah <strong>SWIFT (Society for Worldwide Interbank Financial Telecommunication)</strong>, jaringan pesan global yang digunakan oleh lembaga keuangan untuk mengirimkan informasi transfer dana secara aman."
  },
  {
    id: 25,
    type: "essay",
    category: "Melengkapi - Banking Operations",
    question: "Istilah perbankan untuk transaksi pembalik atau koreksi pembatalan atas transaksi ledger yang telah dicatat sebelumnya adalah ________________ (Pilihan: Reversal / Storno).",
    keywords: ["Storno", "storno", "Reversal", "reversal", "Pembalikan", "pembaikan"],
    explanation: "Istilah perbankan untuk transaksi pembalik/koreksi atas transaksi yang salah adalah <strong>Reversal</strong> atau <strong>Storno</strong>."
  }
];
