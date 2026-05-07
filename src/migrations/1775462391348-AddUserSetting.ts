import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUserSetting1775462391348 implements MigrationInterface {
    name = 'AddUserSetting1775462391348'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "user_setting" ("id" varchar PRIMARY KEY NOT NULL DEFAULT gen_random_uuid(),"focusDuration" integer NOT NULL DEFAULT 25, "shortBreakDuration" integer NOT NULL DEFAULT 5, "longBreakDuration" integer NOT NULL DEFAULT 15, "sessionsBeforeLongBreak" integer NOT NULL DEFAULT 4, "autoStartNext" boolean NOT NULL DEFAULT false, "soundEnabled" boolean NOT NULL DEFAULT true, "soundType" varchar NOT NULL DEFAULT 'default', "userId" varchar NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_4b46d4a3adec99377740b0bafa0" UNIQUE ("userId"), CONSTRAINT "FK_4b46d4a3adec99377740b0bafa0" FOREIGN KEY ("userId") REFERENCES "user" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "user_setting"`);
    }

}
