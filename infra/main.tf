data "oci_core_instance" "web" {
  instance_id = var.instance_ocid
}

resource "oci_core_network_security_group_security_rule" "app_http" {
  network_security_group_id = var.network_security_group_ocid
  direction                 = "INGRESS"
  protocol                  = "6"
  source                    = "0.0.0.0/0"
  source_type               = "CIDR_BLOCK"
  description               = "Examen React con Docker Compose"

  tcp_options {
    destination_port_range {
      min = 8081
      max = 8081
    }
  }
}

output "public_ip" {
  value = data.oci_core_instance.web.public_ip
}
