---
description: 将 Nextcloud monitor api 数据集成到 Home Assistant 的说明。
ha_release: 0.108
ha_domain: nextcloud
---

**Nextcloud** {% term integration %} 会将 [Nextcloud](https://nextcloud.com/) 的摘要信息拉取到 Home Assistant 中。

该集成为内置 Nextcloud [serverinfo 应用](https://github.com/nextcloud/serverinfo)提供的大多数数据点提供传感器和二进制传感器。

要查看你的 Nextcloud 实例暴露了哪些数据点，请浏览以下网址：`https://<your_nextcloud_url>/ocs/v2.php/apps/serverinfo/api/v1/info?format=json&skipUpdate=false`。

![Nextcloud 示例传感器](/home-assistant/images/screenshots/nextcloud-sample-sensor.png)

## 前提条件

该集成有以下 Nextcloud Server 前提条件：

- 用户必须属于 Nextcloud `admin` 组（__*Nextcloud*__ > __*Users*__）
- 必须安装 Nextcloud 的 'Monitoring' 应用（__*Nextcloud*__ > __*Apps*__ > 🔍（搜索图标）> __*Monitoring*__ > __*Enable*__）
- （推荐）应为 Home Assistant 生成一个 Nextcloud 应用密码（__*Nextcloud*__ > __*Settings*__ > __*Personal*__ > __*Security*__ > __*Devices & sessions*__ > __*Create new app password*__）

{% include integrations/config_flow.md %}

## 传感器

对于每个条目，该集成将创建以下 {% term sensors %}：

| 传感器 | 默认启用 |
| ------ | ------------------ |
| 最近 5 分钟活跃用户数 | ✅ |
| 最近一天活跃用户数 | ✅ |
| 最近一小时活跃用户数 | ✅ |
| 文件数量 | ✅ |
| 群组共享数量 | ✅ |
| 链接共享数量 | ✅ |
| 本地存储数量 | ✅ |
| 邮件共享数量 | ✅ |
| 其他存储数量 | ✅ |
| 无密码链接共享数量 | ✅ |
| 房间共享数量 | ✅ |
| 共享数量 | ✅ |
| 收到的共享数量 | ✅ |
| 发送的共享数量 | ✅ |
| 存储数量 | ✅ |
| 主目录存储数量 | ✅ |
| 用户数量 | ✅ |
| 用户共享数量 | ✅ |
| 已安装的应用 | ✅ |
| 头像已启用 | ✅ |
| 最近 1 分钟 CPU 负载 | ✅ |
| 最近 15 分钟 CPU 负载 | ✅ |
| 最近 5 分钟 CPU 负载 | ✅ |
| 缓存 TTL | ❌ |
| 缓存清除次数 | ❌ |
| 缓存内存 | ❌ |
| 缓存内存大小 | ✅ |
| 缓存条目数 | ❌ |
| 缓存命中数 | ❌ |
| 缓存插入数 | ❌ |
| 缓存未命中数 | ❌ |
| 缓存槽位数 | ❌ |
| 缓存启动时间 | ❌ |
| 数据库大小 | ✅ |
| 数据库类型 | ✅ |
| 数据库版本 | ✅ |
| 调试已启用 | ✅ |
| 文件锁定已启用 | ✅ |
| 空闲内存 | ✅ |
| 可用空间 | ✅ |
| 空闲交换内存 | ✅ |
| 内部缓冲区大小 | ❌ |
| 内部空闲内存 | ❌ |
| 内部字符串数量 | ❌ |
| 内部已用内存 | ❌ |
| JIT 已激活 | ❌ |
| JIT 缓冲区空闲 | ❌ |
| JIT 缓冲区大小 | ❌ |
| JIT 已启用 | ❌ |
| JIT 类型 | ❌ |
| JIT 优化标志 | ❌ |
| JIT 优化级别 | ❌ |
| Opcache 黑名单未命中率 | ❌ |
| Opcache 黑名单未命中数 | ❌ |
| Opcache 已缓存键数 | ❌ |
| Opcache 已缓存脚本数 | ❌ |
| Opcache 当前浪费百分比 | ❌ |
| Opcache 空闲内存 | ❌ |
| Opcache 哈希重启次数 | ❌ |
| Opcache 命中率 | ❌ |
| Opcache 命中数 | ❌ |
| Opcache 上次重启时间 | ❌ |
| Opcache 手动重启次数 | ❌ |
| Opcache 最大缓存键数 | ❌ |
| Opcache 未命中数 | ❌ |
| Opcache 内存不足重启次数 | ❌ |
| Opcache 启动时间 | ❌ |
| Opcache 已用内存 | ❌ |
| Opcache 浪费内存 | ❌ |
| PHP 最大执行时间 | ✅ |
| PHP 内存限制 | ✅ |
| PHP 上传文件大小上限 | ✅ |
| PHP 版本 | ✅ |
| 预览已启用 | ✅ |
| SMA 可用内存 | ❌ |
| SMA 段数量 | ❌ |
| SMA 段大小 | ❌ |
| 系统分布式 memcache | ❌ |
| 系统本地 memcache | ❌ |
| 系统锁定 memcache | ❌ |
| 系统主题 | ✅ |
| 系统版本 | ✅ |
| 总内存 | ✅ |
| 总交换内存 | ✅ |
| 可用更新 | ✅ |
| Web 服务器 | ✅ |

## 更新实体

将为每个条目创建一个 {% term update %} 实体。
