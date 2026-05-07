import { MigrationInterface, QueryRunner } from "typeorm";

export class AddTask1775464069466 implements MigrationInterface {
    name = 'AddTask1775464069466'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "task" ("id" varchar PRIMARY KEY NOT NULL DEFAULT gen_random_uuid(),"title" varchar NOT NULL, "completed" boolean NOT NULL DEFAULT false, "order" integer NOT NULL DEFAULT 0, "userId" varchar NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "FK_f316d3fe53497d4d8a2957db8b9" FOREIGN KEY ("userId") REFERENCES "user" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "task"`);
    }

}
