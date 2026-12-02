// Hubs/LiveScoreHub.cs
using Microsoft.AspNetCore.SignalR;

namespace SportPulse.Api.Hubs
{
    public class LiveScoreHub : Hub
    {
        public override async Task OnConnectedAsync()
        {
            await Clients.Caller.SendAsync("Connected", "Successfully connected to LiveScoreHub");
            await base.OnConnectedAsync();
        }

        public override async Task OnDisconnectedAsync(Exception? exception)
        {
            await base.OnDisconnectedAsync(exception);
        }
    }
}