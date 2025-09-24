import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CourseModule } from './course/course.module';
import { ProductModule } from './product/product.module';

@Module({
  imports: [CourseModule, ProductModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
