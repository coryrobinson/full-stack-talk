namespace FullStackTalk.Models;

public record Vehicle
{
    public int Id { get; set; }
    public required string Type { get; set; }
    public required string Make { get; set; }
    public required string Model { get; set; }
    public required string Color { get; set; }
    public required string LicensePlate { get; set; }
    public required string OwnerName { get; set; }
}
