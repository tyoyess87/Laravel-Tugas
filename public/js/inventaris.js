$(document).ready(function () {
    const table = $('#inventarisTable').DataTable({
        ajax: '/inventaris/data',
        columns: [
            // { data: 'id' },
               {
            data: null,
                render: function (data, type, row, meta) {
                    return meta.row + 1;
                },
                orderable: false,
                searchable: false
            },
            { data: 'kode_barang' },
            { data: 'nama_barang' },
            { data: 'jumlah' },
            { data: 'kondisi' },
            { data: 'lokasi' },
            {
                data: 'id',
                render: function (id) {
                    return `
                        <button class="btn btn-sm btn-warning me-1 btnEdit" data-id="${id}">Edit</button>
                        <button class="btn btn-sm btn-danger btnDelete" data-id="${id}">Hapus</button>
                    `;
                }
            }
        ]
    });

    // Modal Tambah
    $('#btnTambah').on('click', function () {
        $('#modalLabel').text('Tambah Barang');
        $('#formData')[0].reset();
        $('#_method').val('');
        $('#formId').val('');
        $('#modalForm').modal('show');
    });

    // Simpan Data
    $('#formData').on('submit', function (e) {
        e.preventDefault();

        let id = $('#formId').val();
        let method = id ? 'PUT' : 'POST';
        let url = id ? `/inventaris/${id}` : '/inventaris';

        $.ajax({
            url: url,
            method: method,
            data: $(this).serialize(),
            success: function (res) {
                $('#modalForm').modal('hide');
                table.ajax.reload();
                alert(res.message);
            },
            error: function (err) {
                alert('Terjadi kesalahan saat menyimpan data.');
            }
        });
    });

    // Edit Data
    $(document).on('click', '.btnEdit', function () {
        let id = $(this).data('id');

        $.get(`/inventaris/${id}`, function (data) {
            $('#modalLabel').text('Edit Barang');
            $('#formId').val(data.id);
            $('#_method').val('PUT');
            $('#kode_barang').val(data.kode_barang);
            $('#nama_barang').val(data.nama_barang);
            $('#jumlah').val(data.jumlah);
            $('#kondisi').val(data.kondisi);
            $('#lokasi').val(data.lokasi);
            $('#modalForm').modal('show');
        });
    });

    // Hapus Data
    $(document).on('click', '.btnDelete', function () {
        let id = $(this).data('id');
        if (confirm('Yakin ingin menghapus data ini?')) {
            $.ajax({
                url: `/inventaris/${id}`,
                type: 'DELETE',
                data: {
                    _token: $('meta[name="csrf-token"]').attr('content')
                },
                success: function (res) {
                    alert(res.message);
                    table.ajax.reload();
                },
                error: function () {
                    alert('Gagal menghapus data.');
                }
            });
        }
    });
});
