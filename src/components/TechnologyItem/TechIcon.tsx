import { Coffee, Cloud, Database, DatabaseZap } from 'lucide-react'

import php from 'simple-icons/icons/php.svg?raw'
import laravel from 'simple-icons/icons/laravel.svg?raw'
import springboot from 'simple-icons/icons/springboot.svg?raw'
import nodedotjs from 'simple-icons/icons/nodedotjs.svg?raw'
import nestjs from 'simple-icons/icons/nestjs.svg?raw'
import javascript from 'simple-icons/icons/javascript.svg?raw'
import react from 'simple-icons/icons/react.svg?raw'
import angular from 'simple-icons/icons/angular.svg?raw'
import html5 from 'simple-icons/icons/html5.svg?raw'
import css from 'simple-icons/icons/css.svg?raw'
import bootstrap from 'simple-icons/icons/bootstrap.svg?raw'
import jquery from 'simple-icons/icons/jquery.svg?raw'
import mysql from 'simple-icons/icons/mysql.svg?raw'
import postgresql from 'simple-icons/icons/postgresql.svg?raw'
import git from 'simple-icons/icons/git.svg?raw'
import socketdotio from 'simple-icons/icons/socketdotio.svg?raw'
import docker from 'simple-icons/icons/docker.svg?raw'
import go from 'simple-icons/icons/go.svg?raw'
import nextdotjs from 'simple-icons/icons/nextdotjs.svg?raw'
import typescript from 'simple-icons/icons/typescript.svg?raw'
import python from 'simple-icons/icons/python.svg?raw'

const rawIcons: Record<string, string> = {
  php,
  laravel,
  springboot,
  nodedotjs,
  nestjs,
  javascript,
  react,
  angular,
  html5,
  css,
  bootstrap,
  jquery,
  mysql,
  postgresql,
  git,
  socketdotio,
  docker,
  go,
  nextdotjs,
  typescript,
  python,
}

/**
 * Java, Oracle, AWS y DynamoDB no tienen logo en simple-icons (retirados por marca registrada).
 * Se usa un icono equivalente de Lucide como alternativa confiable.
 */
const fallbackIcons: Record<string, typeof Coffee> = {
  java: Coffee,
  oracle: Database,
  aws: Cloud,
  dynamodb: DatabaseZap,
}

function sanitizeSvg(svg: string): string {
  return svg.replace('<svg ', '<svg fill="currentColor" ')
}

export function TechIcon({ slug, name }: { slug: string; name: string }) {
  const raw = rawIcons[slug]

  if (raw) {
    return (
      <span
        className="tech-icon"
        role="img"
        aria-label={name}
        dangerouslySetInnerHTML={{ __html: sanitizeSvg(raw) }}
      />
    )
  }

  const FallbackIcon = fallbackIcons[slug]
  if (FallbackIcon) {
    return (
      <span className="tech-icon" role="img" aria-label={name}>
        <FallbackIcon strokeWidth={1.75} />
      </span>
    )
  }

  return null
}
