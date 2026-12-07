// import { Injectable, BadRequestException, InternalServerErrorException } from '@nestjs/common';
// import { DataSource } from 'typeorm';
// import { Order } from './entity/entity-orders.js';
// import { OrderItem } from './entity/entity-orders.js';
// import { Product } from '../products/entity/entity-products.js';
// import { CreateOrderDto } from './dto/create-orders.js';

// @Injectable()
// export class OrdersService {
//   constructor(private readonly dataSource: DataSource) {}

//   //fungsi untuk menambahkan order baru
//   async createOrder(orderDate: any) {
//    //1.membuka koneksi khusus ke connection pool
//    const queryRunner = this.dataSource.createQueryRunner();

//    //2.hubungkan database
//     await queryRunner.connect();

//    //3.buka gerbang transaksi ACID
//    await queryRunner.startTransaction();

//    try{
//     // jalankan logic disini
//     //1. cari produk berdasarkan productId
//     //2. cek apakah produk ada dan stok cukup
//     //3. jika ada, kurangi stok produk
//     //4. simpan order dan order item ke database
//     //

//    }catch (error) {
//     //jika terjadi error, rollback transaksi
//     await queryRunner.rollbackTransaction();
//     throw error;
//    }finally{
//     //tutup koneksi
//     await queryRunner.release();
//    }
// }
// }