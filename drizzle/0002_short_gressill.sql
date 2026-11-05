ALTER TABLE `hub_poll_votes` ADD `accountHash` varchar(64);--> statement-breakpoint
ALTER TABLE `hub_poll_votes` ADD CONSTRAINT `hub_poll_vote_account_uniq` UNIQUE(`pollId`,`accountHash`);