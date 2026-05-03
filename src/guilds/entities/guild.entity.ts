import { Column, Entity, ManyToOne, JoinColumn, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Channel } from '../../channels/entities/channel.entity';


@Entity('guilds')
export class Guild {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  // El owner es el usuario que creó el servidor
  @ManyToOne(() => User, { eager: true })
  @JoinColumn({ name: 'owner_id' })
  owner: User;

  @OneToMany(() => Channel, channel => channel.guild)
  channels: Channel[];
}