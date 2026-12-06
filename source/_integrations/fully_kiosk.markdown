---
description: Instructions on how to integrate Fully Kiosk Browser with Home Assistant
ha_release: 2022.9
ha_domain: fully_kiosk
---
[Fully Kiosk Browser](https://www.fully-kiosk.com) 是一款适用于 Android 设备的强大 Kiosk 浏览器。它提供了多种用于监控和控制 Android 设备的功能。此集成让您能够在 Home Assistant 中控制您的设备并查看其状态。

## 要求

此集成要求在 Fully Kiosk Browser 应用中启用 Fully Remote Admin 功能。该功能需要付费的 Fully Plus 许可证。您可以免费试用，但 Fully Kiosk Browser 会在您的设备上显示水印。

您需要设备的 IP 地址，以及在 Fully Kiosk Browser 应用中设置的 Fully Remote Admin 密码。

{% include integrations/config_flow.md %}

{% configuration_basic %}
主机：
  description: 设备的 IP 地址或主机名。
密码：
  description: 来自 Fully Kiosk Browser 应用的 Fully Remote Admin 密码。
使用 SSL 证书：
  description: Fully Kiosk Browser 是否配置为使用 SSL 证书进行连接。
验证 SSL 证书：
  description: 连接到 Fully Kiosk Browser 时是否验证 SSL 证书。对于自签名证书，此项应关闭。
{% endconfiguration_basic %}

## 功能

以下内容以传感器形式提供：

- 设备已插入
- Kiosk 模式启用/禁用
- 电池电量
- 当前页面
- 当前前台应用
- 设备可用存储空间
- 设备可用 RAM

以下控件可用：

- 将 Fully Kiosk 调至前台
- 将 Fully Kiosk 调至后台
- 加载起始 URL
- 重启 Fully Kiosk Browser 应用
- 重启您的设备（需要 root 权限）
- 维护模式开/关
- 锁定/解锁 Kiosk 模式
- 运动检测开/关
- 屏幕保护程序开/关
- 屏幕保护程序计时器
- 屏幕保护程序亮度
- 屏幕开/关
- 屏幕关闭计时器
- 屏幕亮度
- 播放和停止媒体文件
- 设置设备音量
- 清除 Fully Kiosk Browser 缓存

以下内容以摄像头实体形式提供：

- 摄像头（仅当**运动检测**设置为**开启**时，Fully Kiosk 中的摄像头才起作用）。

以下内容以图像实体形式提供：

- 截图

以下通知实体可用，可传递给 `notify.send_message` 动作：

- 文本转语音
- 覆盖消息

{% note %}
Fully Kiosk Browser 应用不提供有关设备音量或媒体播放状态的反馈，因此我们无法显示当前音量级别或播放状态。
{% endnote %}

{% include integrations/actions.md %}

## 数据更新

此集成每 30 秒对每台 Fully Kiosk Browser 设备 {% term polling polls %} 一次。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
