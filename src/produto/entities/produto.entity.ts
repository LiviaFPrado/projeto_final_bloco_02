import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Categoria } from 'src/categoria/entities/categoria.entity';
import { IsNotEmpty } from 'class-validator';

@Entity({ name: 'tb_produtos' })
export class Produto {

    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty()
    @Column({ length: 100, nullable: false })
    nome: string;

    @Column({ type: 'decimal', nullable: false })
    preco: number;

    @Column({ length: 100, nullable: false })
    laboratorio: string;

    @Column({ nullable: false })
    quantidade: number;

    @ManyToOne(() => Categoria, (categoria) => categoria.produto,
        { onDelete: 'CASCADE' })

    @JoinColumn({ name: 'categoria_id' })
    categoria: Categoria;
}
