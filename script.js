function hitung() {
  let pelanggan = document.getElementById("pelanggan").value;
  let produk = document.getElementById("produk").value;
  let harga = document.getElementById("harga").value;
  let jumlah = document.getElementById("jumlah").value;

  // Validasi
  if (pelanggan == "" || produk == "" || harga == "" || jumlah == "") {
    alert("Semua data wajib diisi!");
    return;
  }

  harga = parseInt(harga);
  jumlah = parseInt(jumlah);

  let totalBelanja = harga * jumlah;

  let potongan = 0;

  if (totalBelanja >= 400000) {
    potongan = 50000;
  }

  let totalBayar = totalBelanja - potongan;

  document.getElementById("hasil").innerHTML = `

    <h3>Hasil Perhitungan</h3>

    <table>
        <tr>
            <td>Nama Pelanggan</td>
            <td>: ${pelanggan}</td>
        </tr>

        <tr>
            <td>Nama Produk</td>
            <td>: ${produk}</td>
        </tr>

        <tr>
            <td>Total Belanja</td>
            <td>: Rp ${totalBelanja.toLocaleString("id-ID")}</td>
        </tr>

        <tr>
            <td>Potongan</td>
            <td>: Rp ${potongan.toLocaleString("id-ID")}</td>
        </tr>

        <tr>
            <td><b>Total Bayar</b></td>
            <td><b>: Rp ${totalBayar.toLocaleString("id-ID")}</b></td>
        </tr>
    </table>

    `;
}

function resetForm() {
  document.getElementById("pelanggan").value = "";
  document.getElementById("produk").value = "";
  document.getElementById("harga").value = "";
  document.getElementById("jumlah").value = "";
  document.getElementById("hasil").innerHTML = "";
}
