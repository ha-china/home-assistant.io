---
title: "Docker Hub 速率限制"
description: "Docker Hub 对拉取次数进行了速率限制。"
---

## 问题所在

Docker Hub 对从其容器仓库获取容器信息的频率施加了限制。更多详情，请参阅 [Docker Hub 速率限制文档][docker-rate-limit]。

Home Assistant 使用 Docker Hub 作为容器仓库。当您的 IP 地址被速率限制时，更新 Home Assistant 容器将会失败。

## 解决方法

如果您正在运行 watchtower 或类似的解决方案来保持容器为最新版本，请重新配置它们以降低检查频率。如果您运行的是 Supervised 安装方式，还应考虑将其完全移除，因为在 Supervisor 旁边运行其他软件是[不受支持的][unsupported-software]。

完成上述操作后，您需要等待限制解除。这可能需要长达 6 小时的时间。

如果您与其他方共享 IP 地址，他们的使用情况也会影响到您。Supervisor 支持使用账户登录 Docker Hub。使用账户后，Supervisor 与 Docker Hub 之间的所有获取操作都会经过身份验证，因此不受匿名速率限制的约束。经过身份验证的用户同样会受到速率限制，但那是与您的账户绑定的专属限额。

_如果您没有 Docker Hub 账户，[可以在此处创建一个][dockerhub-signup]。_

要在 Supervisor 中使用您的 Docker Hub 凭据：

1. 前往 {% my supervisor_store title="**Settings** > **Apps** > **Install app**" %}。
2. 在屏幕右上角，选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Registries**。

3. 在打开的对话框中，选择 **Add new registry**，输入 `docker.io` 作为仓库地址，然后输入您的凭据：

    <p class='img'>
    <img src='/home-assistant/images/screenshots/supervisor_registry_dockerhub.png' alt='在 Supervisor 面板中添加 Docker Hub 的身份验证。'>
    在 Supervisor 面板中添加 Docker Hub 的身份验证。
    </p>

    {% note %}
    上面的截图可能显示 `hub.docker.com` 作为仓库值，但正确的值是 `docker.io`。`hub.docker.com` 是用于浏览 Docker Hub 的网站，而 `docker.io` 是 Supervisor 用于进行身份验证的仓库主机名。
    {% endnote %}

_如果您不想使用 UI，也可以通过 [CLI] 来完成此操作_

[docker-rate-limit]: https://docs.docker.com/docker-hub/download-rate-limit/
[dockerhub-signup]: https://hub.docker.com/signup
[unsupported-software]: /more-info/unsupported/software/
[CLI]: https://github.com/home-assistant/cli
