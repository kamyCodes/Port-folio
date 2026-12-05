"use client";

import {
  AvatarGroup,
  Card,
  Carousel,
  Column,
  Flex,
  Heading,
  Media,
  SmartLink,
  Text,
} from "@once-ui-system/core";
import styles from "./ProjectCard.module.scss";

interface ProjectCardProps {
  href: string;
  priority?: boolean;
  index?: number;
  images: string[];
  title: string;
  content: string;
  description: string;
  avatars: { src: string }[];
  link: string;
  source?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  href,
  priority,
  index,
  images = [],
  title,
  content,
  description,
  avatars,
  link,
  source,
}) => {
  const hasDetails = avatars?.length > 0 || description?.trim() || content?.trim();

  return (
    <Card
      fillWidth
      direction="row"
      s={{ direction: "column" }}
      border="neutral-alpha-weak"
      background="surface"
      radius="l"
      overflow="hidden"
      transition="micro-medium"
      className={styles.card}
      style={
        index !== undefined
          ? ({ "--card-index": index } as React.CSSProperties)
          : undefined
      }
    >
      {images.length > 0 && (
        <div className={styles.media}>
          {images.length > 1 ? (
            <Carousel
              priority={priority}
              aspectRatio="16 / 10"
              className={styles.image}
              sizes="(max-width: 768px) 100vw, 380px"
              items={images.map((image) => ({
                slide: image,
                alt: title,
              }))}
            />
          ) : (
            <Media
              priority={priority}
              className={styles.image}
              sizes="(max-width: 768px) 100vw, 380px"
              aspectRatio="16 / 10"
              radius="none"
              alt={`Thumbnail of ${title}`}
              src={images[0]}
            />
          )}
        </div>
      )}
      {hasDetails && (
        <Column fillWidth padding="l" gap="m" vertical="between" flex={1}>
          <Column fillWidth gap="12">
            {title && (
              <Heading as="h2" wrap="balance" variant="heading-strong-m">
                {title}
              </Heading>
            )}
            {avatars?.length > 0 && <AvatarGroup avatars={avatars} size="s" reverse />}
            {description?.trim() && (
              <Text
                className={styles.description}
                wrap="balance"
                variant="body-default-s"
                onBackground="neutral-weak"
              >
                {description}
              </Text>
            )}
          </Column>
          <Flex className={styles.links} gap="24" wrap paddingTop="8">
            {content?.trim() && (
              <SmartLink
                suffixIcon="arrowRight"
                style={{ margin: "0", width: "fit-content" }}
                href={href}
              >
                <Text variant="body-default-s">Read case study</Text>
              </SmartLink>
            )}
            {link && (
              <SmartLink
                suffixIcon="arrowUpRightFromSquare"
                style={{ margin: "0", width: "fit-content" }}
                href={link}
              >
                <Text variant="body-default-s">View project</Text>
              </SmartLink>
            )}
            {source && (
              <SmartLink
                suffixIcon="github"
                style={{ margin: "0", width: "fit-content" }}
                href={source}
              >
                <Text variant="body-default-s">View source</Text>
              </SmartLink>
            )}
          </Flex>
        </Column>
      )}
      {/* On phones the blurb and the link row above are hidden (see the
          stylesheet), so the whole card becomes the way into the project. */}
      <a
        className={styles.tapTarget}
        href={href}
        aria-label={`${title} — read the case study`}
      />
    </Card>
  );
};
