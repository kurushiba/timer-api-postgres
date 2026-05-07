import { MigrationInterface, QueryRunner } from "typeorm";

export class AddFocusSession1775464314655 implements MigrationInterface {
    name = 'AddFocusSession1775464314655'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "focus_session" ("id" varchar PRIMARY KEY NOT NULL DEFAULT gen_random_uuid(),"type" varchar NOT NULL, "duration" integer NOT NULL, "interrupted" boolean NOT NULL DEFAULT false, "startedAt" TIMESTAMP NOT NULL, "endedAt" TIMESTAMP, "taskId" varchar, "userId" varchar NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "FK_b1ac34e4db8c415d993cadf3b2e" FOREIGN KEY ("taskId") REFERENCES "task" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION, CONSTRAINT "FK_3908f346f94fe3f23842a9ac04c" FOREIGN KEY ("userId") REFERENCES "user" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "focus_session"`);
    }

}
