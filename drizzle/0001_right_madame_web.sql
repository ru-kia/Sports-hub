CREATE TABLE `hub_discussion_comments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`discussionId` int NOT NULL,
	`authorId` int NOT NULL,
	`body` varchar(1000) NOT NULL,
	`status` enum('active','hidden') NOT NULL DEFAULT 'active',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `hub_discussion_comments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `hub_discussion_reactions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`discussionId` int NOT NULL,
	`userId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `hub_discussion_reactions_id` PRIMARY KEY(`id`),
	CONSTRAINT `hub_discussion_reaction_user_uniq` UNIQUE(`discussionId`,`userId`)
);
--> statement-breakpoint
CREATE TABLE `hub_discussion_reports` (
	`id` int AUTO_INCREMENT NOT NULL,
	`discussionId` int NOT NULL,
	`reporterId` int NOT NULL,
	`reason` varchar(240) NOT NULL,
	`status` enum('open','reviewed','action_taken') NOT NULL DEFAULT 'open',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`resolvedAt` timestamp,
	`resolvedBy` int,
	CONSTRAINT `hub_discussion_reports_id` PRIMARY KEY(`id`),
	CONSTRAINT `hub_discussion_report_user_uniq` UNIQUE(`discussionId`,`reporterId`)
);
--> statement-breakpoint
CREATE TABLE `hub_discussions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`authorId` int NOT NULL,
	`title` varchar(160) NOT NULL,
	`body` text NOT NULL,
	`category` varchar(64) NOT NULL,
	`status` enum('active','hidden','removed') NOT NULL DEFAULT 'active',
	`moderatedBy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `hub_discussions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `hub_member_profiles` (
	`userId` int NOT NULL,
	`bio` varchar(280) NOT NULL DEFAULT '',
	`country` varchar(64),
	`favoriteSport` varchar(64),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `hub_member_profiles_userId` PRIMARY KEY(`userId`)
);
--> statement-breakpoint
CREATE TABLE `hub_poll_states` (
	`pollId` varchar(80) NOT NULL,
	`status` enum('active','completed') NOT NULL DEFAULT 'active',
	`updatedBy` int NOT NULL,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `hub_poll_states_pollId` PRIMARY KEY(`pollId`)
);
--> statement-breakpoint
CREATE TABLE `hub_poll_votes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`pollId` varchar(80) NOT NULL,
	`optionId` varchar(100) NOT NULL,
	`voterHash` varchar(64) NOT NULL,
	`userId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `hub_poll_votes_id` PRIMARY KEY(`id`),
	CONSTRAINT `hub_poll_vote_visitor_uniq` UNIQUE(`pollId`,`voterHash`)
);
--> statement-breakpoint
ALTER TABLE `hub_discussion_comments` ADD CONSTRAINT `hub_discussion_comments_discussionId_hub_discussions_id_fk` FOREIGN KEY (`discussionId`) REFERENCES `hub_discussions`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `hub_discussion_comments` ADD CONSTRAINT `hub_discussion_comments_authorId_users_id_fk` FOREIGN KEY (`authorId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `hub_discussion_reactions` ADD CONSTRAINT `hub_discussion_reactions_discussionId_hub_discussions_id_fk` FOREIGN KEY (`discussionId`) REFERENCES `hub_discussions`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `hub_discussion_reactions` ADD CONSTRAINT `hub_discussion_reactions_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `hub_discussion_reports` ADD CONSTRAINT `hub_discussion_reports_discussionId_hub_discussions_id_fk` FOREIGN KEY (`discussionId`) REFERENCES `hub_discussions`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `hub_discussion_reports` ADD CONSTRAINT `hub_discussion_reports_reporterId_users_id_fk` FOREIGN KEY (`reporterId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `hub_discussion_reports` ADD CONSTRAINT `hub_discussion_reports_resolvedBy_users_id_fk` FOREIGN KEY (`resolvedBy`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `hub_discussions` ADD CONSTRAINT `hub_discussions_authorId_users_id_fk` FOREIGN KEY (`authorId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `hub_discussions` ADD CONSTRAINT `hub_discussions_moderatedBy_users_id_fk` FOREIGN KEY (`moderatedBy`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `hub_member_profiles` ADD CONSTRAINT `hub_member_profiles_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `hub_poll_states` ADD CONSTRAINT `hub_poll_states_updatedBy_users_id_fk` FOREIGN KEY (`updatedBy`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `hub_poll_votes` ADD CONSTRAINT `hub_poll_votes_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;