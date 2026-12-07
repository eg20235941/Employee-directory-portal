variable "aws_region" {
  description = "AWS region for deployment"
  type        = string
  default     = "ap-southeast-2"
}

variable "instance_type" {
  description = "EC2 instance type"
  type        = string
  default     = "t3.small"
}

variable "project_name" {
  description = "Project name"
  type        = string
  default     = "employee-directory-portal"
}

variable "vpc_id" {
  description = "Existing AWS default VPC ID"
  type        = string
  default     = "vpc-0dda5f21eb7a7c0ae"
}

variable "subnet_id" {
  description = "Existing public subnet ID"
  type        = string
  default     = "subnet-027c45ab5154e87c2"
}

variable "ssh_allowed_cidr" {
  description = "Public IP allowed to access EC2 through SSH"
  type        = string
  default     = "192.248.50.253/32"
}

variable "key_name" {
  description = "EC2 SSH key pair name"
  type        = string
  default     = "employee-portal-key"
}
