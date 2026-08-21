namespace ArenaHub.Domain.Common
{
    public static class SlotOverlapDetector
    {
        /// <summary>
        /// Determines whether candidate interval [startA, endA) overlaps with interval [startB, endB).
        /// Standard interval intersection formula: startA &lt; endB AND endA &gt; startB.
        /// Adjacent intervals (e.g. 09:00-10:00 and 10:00-11:00) do NOT overlap.
        /// </summary>
        public static bool HasOverlap(DateTime startA, DateTime endA, DateTime startB, DateTime endB)
        {
            return startA < endB && endA > startB;
        }

        /// <summary>
        /// Determines whether candidate time interval [startA, endA) overlaps with interval [startB, endB).
        /// </summary>
        public static bool HasOverlap(TimeOnly startA, TimeOnly endA, TimeOnly startB, TimeOnly endB)
        {
            return startA < endB && endA > startB;
        }
    }
}
