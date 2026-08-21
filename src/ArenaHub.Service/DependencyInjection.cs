using ArenaHub.Service.Implementations;
using ArenaHub.Service.Interfaces;
using Microsoft.Extensions.DependencyInjection;

namespace ArenaHub.Service
{
    public static class DependencyInjection
    {
        public static IServiceCollection AddApplicationServices(this IServiceCollection services)
        {
            services.AddScoped<ISportService, SportService>();
            services.AddScoped<ITurfService, TurfService>();
            services.AddScoped<IAvailabilityService, AvailabilityService>();

            return services;

        }
    }
}
