import 'server-only'
import { serverEnv } from '@/lib/env'

/** Key namespaces. Add a new one here before using it, so keys stay discoverable. */
export type Namespace = 'cache' | 'session' | 'temp' | 'ratelimit'

/** Builds `prefix:namespace:part1:part2` — e.g. `jg:cache:posts:list`. */
export function redisKey(namespace: Namespace, ...parts: Array<string | number>): string {
  return [serverEnv.redisKeyPrefix, namespace, ...parts].join(':')
}
