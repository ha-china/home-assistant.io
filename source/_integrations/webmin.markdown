---
description: 如何在 Home Assistant 中设置 Webmin 的说明。
ha_release: 2024.3
ha_domain: webmin
---

[Webmin](https://webmin.com) 是一个基于网页的界面，用于类 Unix 服务器的系统管理。

此{% term integration %}提供用于监控服务器 CPU 和内存使用情况的传感器。

## 前提条件

### 身份验证设置

{% warning %}
在公开具有系统级访问权限的服务之前，请务必考虑您自己的设置和安全需求。
{% endwarning %}

作为一种良好的安全实践，请为 Home Assistant 创建一个专用的 Webmin 用户。使用专用账户可以确保在您更改 Webmin 的主登录方式时，此集成仍能不间断地运行，并且可以实现更细粒度的访问控制，从而只向 Home Assistant 提供必要的数据和访问权限。

#### 建议的用户设置

- 使用强密码创建账户，
- 仅启用 _"Can accept RPC calls"_ 权限（位于"Permissions for all modules"下），
- 考虑为其他用户禁用 _"Can accept RPC calls"_ 权限（除非有特殊需要），
- 考虑将此账户限制为仅允许通过您的 Home Assistant 实例的 IP 地址进行访问（如果合适的话）。

{% note %}
Webmin API 会忽略通过前端设置的任何双因素认证（2FA）。即使启用了 2FA，仍然可以仅使用用户名和密码来使用 API。
{% endnote %}

### 所需的 Webmin Perl 模块

在配置集成之前，请确保已通过 [Webmin Perl Modules](https://webmin.com/docs/modules/perl-modules/) 安装 `XML::Parser` Perl 模块。

#### 安装 XML::Parser Perl 模块

1. 在 Webmin 界面中，前往 **Tools** > **Perl Modules**。
2. 在 **Install module** 选项卡下，在 **From CPAN** 文本框中输入 `XML::Parser`。
3. 选择对话框底部的 **Install**。
4. 确认安装成功。
   - 如果安装成功：
     - 继续 Home Assistant 的其余步骤。
   - 如果安装失败：
     - 请参阅 [Webmin Perl Modules 文档](https://webmin.com/docs/modules/perl-modules/)以解决 Webmin 的相关问题。
     - 重试模块安装，并确认 `XML::Parser` 已列在 Perl Modules 页面的 **Existing Modules** 下。
{% include integrations/config_flow.md %}

## 传感器

{% note %}
所有实体（entity）默认均为**禁用**状态。您必须启用您想要使用的实体。
{% endnote %}

提供以下传感器：

- 负载（1 分钟）
- 负载（5 分钟）
- 负载（15 分钟）
- 内存总量
- 可用内存
- 交换空间总量
- 可用交换空间
- 所有磁盘的总空间
- 所有磁盘的可用空间
- 所有磁盘的已用空间
- 对于每个文件系统挂载点：
  - 已用空间
  - 可用空间
  - 总空间
  - 已用 inode
  - 可用 inode
  - inode 总数
  - 磁盘使用率（百分比）
  - inode 使用率（百分比）
