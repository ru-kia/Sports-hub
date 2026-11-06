ALTER TABLE `hub_discussion_comments` DROP FOREIGN KEY `hub_discussion_comments_authorId_users_id_fk`;
--> statement-breakpoint
ALTER TABLE `hub_discussion_reactions` DROP FOREIGN KEY `hub_discussion_reactions_userId_users_id_fk`;
--> statement-breakpoint
ALTER TABLE `hub_discussion_reports` DROP FOREIGN KEY `hub_discussion_reports_reporterId_users_id_fk`;
--> statement-breakpoint
ALTER TABLE `hub_discussions` DROP FOREIGN KEY `hub_discussions_authorId_users_id_fk`;
--> statement-breakpoint
ALTER TABLE `hub_discussion_comments` MODIFY COLUMN `authorId` int;--> statement-breakpoint
ALTER TABLE `hub_discussion_reactions` MODIFY COLUMN `userId` int;--> statement-breakpoint
ALTER TABLE `hub_discussion_reports` MODIFY COLUMN `reporterId` int;--> statement-breakpoint
ALTER TABLE `hub_discussions` MODIFY COLUMN `authorId` int;--> statement-breakpoint
ALTER TABLE `hub_discussion_comments` ADD `visitorHash` varchar(64) NULL;--> statement-breakpoint
UPDATE `hub_discussion_comments` SET `visitorHash` = SHA2(CONCAT('ash-legacy-comment:', `id`), 256) WHERE `visitorHash` IS NULL;--> statement-breakpoint
ALTER TABLE `hub_discussion_comments` MODIFY COLUMN `visitorHash` varchar(64) NOT NULL;--> statement-breakpoint
ALTER TABLE `hub_discussion_reactions` ADD `visitorHash` varchar(64) NULL;--> statement-breakpoint
UPDATE `hub_discussion_reactions` SET `visitorHash` = SHA2(CONCAT('ash-legacy-reaction:', `id`), 256) WHERE `visitorHash` IS NULL;--> statement-breakpoint
ALTER TABLE `hub_discussion_reactions` MODIFY COLUMN `visitorHash` varchar(64) NOT NULL;--> statement-breakpoint
ALTER TABLE `hub_discussion_reports` ADD `visitorHash` varchar(64) NULL;--> statement-breakpoint
UPDATE `hub_discussion_reports` SET `visitorHash` = SHA2(CONCAT('ash-legacy-report:', `id`), 256) WHERE `visitorHash` IS NULL;--> statement-breakpoint
ALTER TABLE `hub_discussion_reports` MODIFY COLUMN `visitorHash` varchar(64) NOT NULL;--> statement-breakpoint
ALTER TABLE `hub_discussions` ADD `visitorHash` varchar(64) NULL;--> statement-breakpoint
UPDATE `hub_discussions` SET `visitorHash` = SHA2(CONCAT('ash-legacy-discussion:', `id`), 256) WHERE `visitorHash` IS NULL;--> statement-breakpoint
ALTER TABLE `hub_discussions` MODIFY COLUMN `visitorHash` varchar(64) NOT NULL;--> statement-breakpoint
ALTER TABLE `hub_discussion_reactions` ADD CONSTRAINT `hub_discussion_reaction_visitor_uniq` UNIQUE(`discussionId`,`visitorHash`);--> statement-breakpoint
ALTER TABLE `hub_discussion_reports` ADD CONSTRAINT `hub_discussion_report_visitor_uniq` UNIQUE(`discussionId`,`visitorHash`);--> statement-breakpoint
ALTER TABLE `hub_discussion_comments` ADD CONSTRAINT `hub_discussion_comments_authorId_users_id_fk` FOREIGN KEY (`authorId`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `hub_discussion_reactions` ADD CONSTRAINT `hub_discussion_reactions_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `hub_discussion_reports` ADD CONSTRAINT `hub_discussion_reports_reporterId_users_id_fk` FOREIGN KEY (`reporterId`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `hub_discussions` ADD CONSTRAINT `hub_discussions_authorId_users_id_fk` FOREIGN KEY (`authorId`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;
