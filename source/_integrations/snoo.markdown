---
description: 将 Snoo 集成到 Home Assistant 的说明
ha_release: 2025.3
ha_domain: snoo
---

[Snoo](https://www.happiestbaby.com/products/snoo-smart-bassinet) 是由 [Happiest Baby](https://www.happiestbaby.com/) 制造的智能婴儿摇篮，可以帮助宝宝入睡并保持睡眠。


## 安装集成
此集成遵循标准集成安装流程，无需额外步骤。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
  description: "您的 Snoo 账户的用户名或电子邮件地址。"
Password:
  description: "您的 Snoo 账户的密码。"
{% endconfiguration_basic %}

## 二进制传感器

### 左右安全夹

指示左侧或右侧安全夹是否连接到宝宝的襁褓上。

## 事件

### Snoo 事件

这些是您的设备广播的事件。最值得关注的事件是宝宝哭泣。

它们可以是：

- Timer - 当前 Snoo 档位的计时器已启动或更新。
- Cry - Snoo 检测到您的宝宝在哭泣。
- Command sent - Snoo 已接收到一条命令。
- Safety clip changed - 左侧或右侧安全夹已断开或连接。
- Long activity press - 活动按钮被长按。
- Activity press - 活动按钮被按下。
- Power button pressed - 电源按钮被按下。
- Status requested - 集成或您的移动应用请求了状态更新。
- Sleepytime sounds updated - Sleepytime 声音被开启或关闭。
- Config change - 某项配置发生了变化，例如晃动限制器。

## 传感器

### 状态

Snoo 可以处于以下 8 种状态之一：
1. Baseline - 这是 Snoo 启动时的基本状态。它尚未检测到需要进一步安抚。
2. Level 1 - 这是最低的安抚档位。
3. Level 2
4. Level 3
5. Level 4
6. Stop - Snoo 已停止运行。
7. Pre-timeout - Snoo 正在准备停止轮换档位。
8. Timeout - Snoo 正在停止轮换档位。

## 剩余时间
这表示距离 Snoo 更换档位还有多长时间；如果当前不打算更换档位，则为 Unknown（未知）。

## 选择

### 强度

这允许您设置 Snoo 的安抚级别。

1. Baseline - 这是 Snoo 启动时的基本状态。它尚未检测到需要进一步安抚。
2. Weaning baseline - 与 Baseline 相同，但不包含晃动。
3. Level 1 - 这是最低的安抚档位。
4. Level 2
5. Level 3
6. Level 4
7. Stop - Snoo 已停止运行。

## 开关

### 档位锁定

将 SNOO 的节奏锁定在宝宝最喜欢的档位（Baseline、Level 1 或 Level 2）。

### Sleepytime 声音

允许您在将宝宝放入 SNOO 之前，或在为宝宝换尿布或喂奶而将宝宝抱出 SNOO 之后，开启 SNOO 的安抚声音。

## 按钮

### 启动

启动 SNOO 的 Sleepytime 声音和晃动。此操作会遵循诸如乘车模式或断奶模式等设置。

## 数据更新

该集成通过 Happiest Baby 云订阅来自您 SNOO 的更新。它在启动时会请求一次 SNOO 的状态，之后 SNOO 会在变化发生时推送这些变化。

## 移除集成

{% include integrations/remove_device_service.md %}
