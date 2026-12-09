---
description: 从 Home Assistant 访问和控制 Agent DVR。
ha_release: '0.110'
ha_domain: agent_dvr
---

[Agent DVR](https://www.ispyconnect.com/download.aspx/) 是一款适用于 Windows 10、Mac 和 Linux 的免费* 软件 DVR 解决方案。Agent DVR 作为服务或控制台应用程序运行，可以访问和控制大量第三方摄像头，并具备高级移动侦测功能，包括用于物体识别的 DeepStack 集成。iSpyConnect 网站提供安全的（SSL）远程访问，无需端口转发。

你可以通过集成使用服务器的 IP 地址和端口添加 Agent DVR，例如：`http://192.168.1.3:8090/`。如果你在 Agent DVR 服务器配置中开启了“Protect API”，可以提供用户名和密码作为 URL 的一部分，例如：`http://username:password@192.168.1.3:8090`。

## Agent DVR 应用

在 Home Assistant OS 上，你也可以在同一台机器上将 Agent DVR 作为应用运行：

{% my supervisor_addon badge addon="a910219e_agentdvr" repository_url="https://github.com/ispysoftware/home-assistant-apps" %}

当应用运行时，Home Assistant 会发现它，并在 {% my integrations title="**Settings** > **Devices & services**" %} 下将 **Agent DVR** 显示为 **已发现**。选择 **添加** 进行设置；无需输入主机或端口。

{% include integrations/config_flow.md discovery=true %}

{% important %}
请确保使用 Agent DVR v2.6.1.0 及以上版本
{% endimportant %}

## 报警控制面板

报告当前报警状态，并可用于布防和撤防系统。

{% include integrations/actions.md %}

Agent DVR 摄像头还支持标准的[摄像头动作](/home-assistant/integrations/camera/#list-of-actions)，例如打开或关闭摄像头以及切换移动侦测。

## Iframe

- 使用网页卡片，你可以将 Agent DVR 查看器直接嵌入 Home Assistant。只需将其指向[Agent DVR Web 应用](https://www.ispyconnect.com/app/)

<p class='img'>
<img src='/home-assistant/images/screenshots/agent_dvr.jpg' />
</p>

*Agent 通过订阅服务提供额外服务，例如安全的远程访问（无需端口转发）和云上传。
