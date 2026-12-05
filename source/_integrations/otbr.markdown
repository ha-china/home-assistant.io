---
ha_release: 2023.2
ha_domain: otbr
---

**OpenThread Border Router** {% term integration %} 集成允许从 Python 以及通过 WebSocket 调用 OpenThread 边界路由器的 REST API。

当安装了适用于 Home Assistant 的 **OpenThread Border Router** 应用（以前称为附加组件（add-on））时，此集成会自动安装。对于 Home Assistant Yellow、Connect&nbsp;ZBT-1 或 Connect&nbsp;ZBT-2，请参考以下步骤：

- [在 Home Assistant Yellow 上启用 Thread](https://support.nabucasa.com/hc/articles/25742476767517)
- [在 Home Assistant Connect ZBT-1 上启用 Thread](https://support.nabucasa.com/hc/sections/26122472719517)
- [在 Home Assistant Connect ZBT-2 上启用 Thread](https://support.nabucasa.com/hc/sections/31260019451421)

手动安装此集成属于高级用例，例如当您运行自己的边界路由器时。如果您确实有这样的用例，请按照以下步骤操作：

{% include integrations/config_flow.md %}

当要求提供 URL 时，请输入边界路由器 REST API 的地址。该 URL 使用纯 HTTP 而非 HTTPS，并包含边界路由器的主机名和端口。标准的 OpenThread 边界路由器在端口 `8081` 上公开其 REST API，因此您的 URL 通常类似于 `http://192.168.1.42:8081`。请将 IP 地址替换为您边界路由器的 IP 地址。

要查看应用文档，请前往 {% my supervisor_addon title="**Settings** > **Apps** > **OpenThread Border Router**" addon="core_openthread_border_router" %} 并选择 **Documentation** 标签页。
